/**
 * Runs TeX off the main thread. Use with Comlink:
 *
 *   const api = Comlink.wrap<LatexWorker>(new LatexWorkerClass())
 *   const result = await api.compile(request, Comlink.proxy(onEvent))
 *
 * TeX itself is BusyTeX's WebAssembly build, downloaded on first use (see `./assets`). It runs in one blocking
 * call, so to stop a compile the page terminates the worker and starts a new one.
 */

import { expose } from 'comlink'
import { ToolError } from '../../shared/errors'
import {
  BIBER_FILES,
  ENGINE_BASE_URL,
  ENGINE_CORE,
  ENGINE_VERSION,
  PACKAGE_SET_ORDER,
  PACKAGE_SETS,
  type PackageSetId,
} from './assets'
import { missingPackages, parseLog, unwrapLog } from './log'
import { bytesOf, scanProject } from './project'
import type { CompileResult, Diagnostic, EngineEvent, ProjectFile, TexEngine } from './types'

type Emit = (event: EngineEvent) => void

interface Pipeline {
  Module: Promise<unknown> | null
  env: unknown
  project_dir: string
  data_package_resolver: { resolve: () => Promise<Record<string, never>> }
  biber: unknown
  print: (line: string) => void
  reload_module_if_needed: (
    preload: boolean,
    env: unknown,
    dir: string,
    packages: string[],
  ) => Promise<unknown> | undefined
  compile: (
    files: { path: string; contents: string | Uint8Array | null }[],
    main: string,
    bibtex: boolean,
    biber: boolean,
    makeindex: boolean | null,
    rerun: boolean | null,
    verbose: string,
    driver: string,
    packages: string[],
    endpoint: string,
    shellEscape: boolean,
  ) => Promise<{
    pdf: Uint8Array | null
    synctex: Uint8Array | null
    exit_code: number
    logs: { cmd: string; log: string; stdout: string; stderr: string; aux: string }[]
  }>
}

interface Scope {
  BusytexPipeline: (new (
    ...args: unknown[]
  ) => Pipeline) & {
    dataFileDownloads?: Record<string, { loaded: number; total: number }>
  }
  BusytexBiber: new (...args: unknown[]) => unknown
  fetch: typeof fetch
}

const scope = self as unknown as Scope & typeof globalThis
const CACHE_NAME = `kitdino-latex-${ENGINE_VERSION}`
const DRIVERS: Record<TexEngine, string> = {
  xelatex: 'xetex_bibtex8_dvipdfmx',
  pdflatex: 'pdftex_bibtex8',
  lualatex: 'luahbtex_bibtex8',
}

const nativeFetch = self.fetch.bind(self)
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const urlOf = (file: string) => `${ENGINE_BASE_URL}/${file}`

let emit: Emit = () => {}
let cachePromise: Promise<Cache | null> | undefined
let storageWarned = false

const openCache = () => (cachePromise ??= caches.open(CACHE_NAME).catch(() => null))

const warnStorage = (problem: 'quota' | 'unavailable') => {
  if (storageWarned) return
  storageWarned = true
  emit({ kind: 'storage', problem })
}

const downloadFailed = (file: string, cause: unknown) =>
  new ToolError(
    `We could not download the LaTeX engine file ${file}. Check your connection and try again.`,
    'latex-download',
    { cause },
  )

/** `fetch` that tries again with growing pauses, so a short outage on the host does not fail a compile. */
async function fetchWithRetry(url: string, init?: RequestInit): Promise<Response> {
  let last: unknown
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt) await sleep(1000 * 2 ** (attempt - 1))
    try {
      const response = await nativeFetch(url, init)
      if (response.ok) return response
      last = new Error(`HTTP ${response.status}`)
      if (response.status < 500 && response.status !== 429) break
    } catch (error) {
      last = error
    }
  }
  throw downloadFailed(url.slice(url.lastIndexOf('/') + 1), last)
}

/** Progress of one named group of files, with a speed estimate. */
function meter(label: string, total: number) {
  const started = performance.now()
  let done = 0
  return (loaded: number) => {
    done = Math.max(done, loaded)
    const seconds = Math.max(0.25, (performance.now() - started) / 1000)
    emit({ kind: 'download', label, loaded: done, total, bytesPerSecond: done / seconds })
  }
}

/** A file from the engine host, from the browser cache when we have it. */
async function engineFile(file: string, report?: (loaded: number) => void): Promise<Blob> {
  const url = urlOf(file)
  const cache = await openCache()
  const hit = await cache?.match(url)
  if (hit) {
    const blob = await hit.blob()
    report?.(blob.size)
    return blob
  }
  const response = await fetchWithRetry(url)
  const chunks: Uint8Array[] = []
  let loaded = 0
  const reader = response.body?.getReader()
  if (!reader) {
    const blob = await response.blob()
    report?.(blob.size)
    return blob
  }
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value)
    loaded += value.length
    report?.(loaded)
  }
  const blob = new Blob(chunks as BlobPart[], { type: response.headers.get('content-type') ?? '' })
  if (!cache) warnStorage('unavailable')
  else {
    try {
      await cache.put(url, new Response(blob, { headers: { 'content-type': blob.type } }))
    } catch {
      warnStorage('quota')
    }
  }
  return blob
}

/** Runs a classic script from the host at global scope. (A module worker has no `importScripts`.) */
const loadScript = async (url: string) => {
  const file = url.slice(url.lastIndexOf('/') + 1)
  const text = await (await engineFile(file)).text()
  // biome-ignore lint/security/noGlobalEval: module workers have no importScripts; the unmodified engine script must run in the global scope
  const globalEval = eval
  globalEval(`${text}\n//# sourceURL=${url}`)
}

/* ---------------------------------------------------------------------------------------------
 * Which TeX file set holds a file
 * ------------------------------------------------------------------------------------------- */

const indexes = new Map<PackageSetId, Set<string>>()

/** The names of every file in a set, read from the set's loader script. */
async function indexOf(set: PackageSetId): Promise<Set<string>> {
  const known = indexes.get(set)
  if (known) return known
  const text = await (await engineFile(PACKAGE_SETS[set].script)).text()
  const names = new Set<string>()
  for (const match of text.matchAll(/filename:"([^"]+)"/g)) {
    const path = match[1] ?? ''
    names.add(path.slice(path.lastIndexOf('/') + 1))
  }
  indexes.set(set, names)
  return names
}

/** The first set that has this file name, or `undefined` when no set does. */
async function setHolding(name: string): Promise<PackageSetId | undefined> {
  for (const set of PACKAGE_SET_ORDER) if ((await indexOf(set)).has(name)) return set
  return undefined
}

/* ---------------------------------------------------------------------------------------------
 * The engine
 * ------------------------------------------------------------------------------------------- */

let starting: Promise<Pipeline> | undefined
const loaded = new Set<PackageSetId>()

/** Reports how far the TeX file sets have downloaded (the loader scripts keep a running count). */
function watchSetDownload(label: string, total: number): () => void {
  const report = meter(label, total)
  const timer = setInterval(() => {
    const downloads = Object.values(scope.BusytexPipeline.dataFileDownloads ?? {})
    report(downloads.reduce((sum, item) => sum + item.loaded, 0))
  }, 250)
  return () => clearInterval(timer)
}

async function startPipeline(): Promise<Pipeline> {
  const report = meter(
    'LaTeX engine',
    ENGINE_CORE.reduce((sum, item) => sum + item.bytes, 0),
  )
  let sofar = 0
  const sizes = new Map<string, number>()
  const note = (file: string) => (done: number) => {
    sizes.set(file, done)
    sofar = [...sizes.values()].reduce((sum, value) => sum + value, 0)
    report(sofar)
  }
  await Promise.all([
    engineFile('busytex.js', note('busytex.js')),
    loadScript(urlOf('busytex_pipeline.js')),
    loadScript(urlOf('busytex_biber.js')),
  ])
  const wasm = await engineFile('busytex.wasm', note('busytex.wasm'))

  // The loader scripts read the data files with plain `fetch`: give those the same retries.
  scope.fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    return url.startsWith(ENGINE_BASE_URL) && url.endsWith('.data')
      ? fetchWithRetry(url, init)
      : nativeFetch(input, init)
  }

  const wasmUrl = URL.createObjectURL(new Blob([wasm], { type: 'application/wasm' }))
  const basic = PACKAGE_SETS.basic
  const stop = watchSetDownload(basic.label, basic.bytes)
  try {
    const created = new scope.BusytexPipeline(
      urlOf('busytex.js'),
      wasmUrl,
      [],
      [urlOf(basic.script)],
      [],
      (line: string) => onPrint(line),
      () => {},
      true,
      loadScript,
    )
    await created.Module
    loaded.add('basic')
    emit({ kind: 'starting' })
    return created
  } finally {
    stop()
  }
}

let onPrint: (line: string) => void = () => {}

const ensurePipeline = () => {
  starting ??= startPipeline().then(
    (created) => created,
    (error) => {
      starting = undefined
      throw error
    },
  )
  return starting
}

/** Loads more TeX file sets into the running engine. */
async function loadSets(created: Pipeline, sets: readonly PackageSetId[]) {
  const wanted = sets.filter((set) => !loaded.has(set))
  if (wanted.length === 0) return
  const total = wanted.reduce((sum, set) => sum + PACKAGE_SETS[set].bytes, 0)
  const stop = watchSetDownload(wanted.map((set) => PACKAGE_SETS[set].label).join(', '), total)
  try {
    const urls = [...loaded, ...wanted].map((set) => urlOf(PACKAGE_SETS[set].script))
    created.Module =
      created.reload_module_if_needed(false, created.env, created.project_dir, urls) ?? created.Module
    await created.Module
    for (const set of wanted) loaded.add(set)
    emit({ kind: 'fetched', label: wanted.map((set) => PACKAGE_SETS[set].label).join(', ') })
  } finally {
    stop()
  }
}

/**
 * The sets are nested: `recommended` holds everything `basic` has, and `extra` everything `recommended` has. So a
 * project needs only the biggest set any of its files lives in.
 */
const biggest = (sets: ReadonlySet<PackageSetId>): PackageSetId | undefined =>
  [...PACKAGE_SET_ORDER].reverse().find((set) => sets.has(set))

/** Fetches biber on first use and gives the engine a copy that comes from our cache. */
async function ensureBiber(created: Pipeline) {
  if (created.biber) return
  const total = BIBER_FILES.reduce((sum, item) => sum + item.bytes, 0)
  const report = meter('Biber (bibliography tool)', total)
  const sizes = new Map<string, number>()
  const note = (file: string) => (done: number) => {
    sizes.set(file, done)
    report([...sizes.values()].reduce((sum, value) => sum + value, 0))
  }
  const [, wasm, data] = await Promise.all(BIBER_FILES.map((item) => engineFile(item.file, note(item.file))))
  await loadScript(urlOf('biber.js'))
  const blobUrl = (blob: Blob | undefined, type: string) =>
    URL.createObjectURL(new Blob([blob ?? new Blob()], { type }))
  created.biber = new scope.BusytexBiber(
    urlOf('biber.js'),
    blobUrl(wasm, 'application/wasm'),
    blobUrl(data, 'application/octet-stream'),
    created.print.bind(created),
    loadScript,
  )
}

/* ---------------------------------------------------------------------------------------------
 * Compiling
 * ------------------------------------------------------------------------------------------- */

export interface CompileRequest {
  files: ProjectFile[]
  main: string
  engine: TexEngine
}

const FILE_NOT_FOUND =
  /File [`'](.+?)' not found|I can't find file [`'](.+?)'|\(file ([^)\s]+)\): cannot open|Font \S+=(\S+) at \S+ not loadable: Metric/g

/** Names the project reads that no TeX file set has, so we can say so before wasting a download. */
async function unavailable(files: readonly ProjectFile[], names: readonly string[], ext: 'sty' | 'cls') {
  const local = new Set(files.map((file) => file.path.slice(file.path.lastIndexOf('/') + 1)))
  const missing: string[] = []
  for (const name of names) {
    if (local.has(`${name}.${ext}`) || local.has(name)) continue
    if (!(await setHolding(`${name.slice(name.lastIndexOf('/') + 1)}.${ext}`))) missing.push(name)
  }
  return missing
}

const noPackage = (kind: 'package' | 'class', name: string): Diagnostic => ({
  severity: 'error',
  message: `${kind === 'package' ? 'Package' : 'Class'} \`${name}\` is not available here.`,
  missing: { kind, name },
})

async function compileOnce(
  created: Pipeline,
  request: CompileRequest,
  bib: { bibtex: boolean; biber: boolean },
) {
  const files = request.files.map((file) => ({
    path: file.path,
    contents: typeof file.content === 'string' ? file.content : bytesOf(file),
  }))
  return created.compile(
    files,
    request.main,
    bib.bibtex,
    bib.biber,
    null,
    true,
    'silent',
    DRIVERS[request.engine],
    [],
    '',
    false,
  )
}

const logText = (logs: { log: string; stdout: string; stderr: string; aux: string }[]) =>
  logs.map((entry) => [entry.log, entry.stdout, entry.stderr].filter(Boolean).join('\n')).join('\n\n')

async function compile(request: CompileRequest, onEvent: Emit): Promise<CompileResult> {
  emit = onEvent
  const known = request.files.map((file) => file.path)
  const scan = scanProject(request.files)

  const missingClasses = await unavailable(request.files, scan.classes, 'cls')
  const missingStyles = await unavailable(request.files, scan.packages, 'sty')
  const preflight = [
    ...missingClasses.map((name) => noPackage('class', name)),
    ...missingStyles.map((name) => noPackage('package', name)),
  ]
  if (preflight.length) return { ok: false, log: '', diagnostics: preflight }

  const created = await ensurePipeline()
  const needed = new Set<PackageSetId>()
  for (const [names, ext] of [
    [scan.classes, 'cls'],
    [scan.packages, 'sty'],
  ] as const) {
    for (const name of names) {
      const set = await setHolding(`${name.slice(name.lastIndexOf('/') + 1)}.${ext}`)
      if (set && set !== 'basic') needed.add(set)
    }
  }
  const bigger = biggest(needed)
  if (bigger) await loadSets(created, [bigger])
  if (scan.usesBiblatex && scan.biblatexBackend === 'biber') await ensureBiber(created)

  // Our own scan above decides what to load, so the pipeline must not guess (it would load every set).
  created.data_package_resolver.resolve = async () => ({})

  let step = 0
  onPrint = (line) => {
    const tool = /^\$ (?:busytex )?(\S+)/.exec(line)?.[1]
    if (tool && !tool.startsWith('echo') && !tool.startsWith('#'))
      onEvent({ kind: 'pass', step: ++step, tool })
  }

  const bib = {
    bibtex: scan.usesBibtex || scan.usesBiblatex,
    biber: scan.usesBiblatex && scan.biblatexBackend === 'biber',
  }
  for (let attempt = 0; ; attempt++) {
    const result = await compileOnce(created, request, bib)
    const log = logText(result.logs)
    const diagnostics = parseLog(log, known)
    if (result.exit_code === 0 && result.pdf) {
      return {
        ok: true,
        pdf: result.pdf,
        ...(result.synctex ? { synctex: result.synctex } : {}),
        log,
        diagnostics,
      }
    }
    // A file the loaded sets lack may sit in a set we have not loaded yet (a package that a package loads).
    const wanted = new Set<PackageSetId>()
    for (const match of unwrapLog(log).join(String.fromCharCode(10)).matchAll(FILE_NOT_FOUND)) {
      const name = (match[1] ?? match[2] ?? match[3] ?? (match[4] ? `${match[4]}.tfm` : '')).replace(
        /^.*\//,
        '',
      )
      const set = name ? await setHolding(/\.\w+$/.test(name) ? name : `${name}.tex`) : undefined
      if (set && !loaded.has(set)) wanted.add(set)
    }
    const bigger = biggest(wanted)
    if (bigger && attempt < 3) {
      step = 0
      await loadSets(created, [bigger])
      continue
    }
    if (missingPackages(diagnostics).length === 0 && diagnostics.every((d) => d.severity !== 'error')) {
      diagnostics.push({
        severity: 'error',
        message: 'TeX stopped without saying why. Open the log for details.',
      })
    }
    return { ok: false, log, diagnostics }
  }
}

const api = {
  /** Downloads and starts the engine, so the first compile has nothing left to wait for. */
  async warmUp(onEvent: Emit): Promise<void> {
    emit = onEvent
    await ensurePipeline()
  },

  async compile(request: CompileRequest, onEvent: Emit): Promise<CompileResult> {
    try {
      return await compile(request, onEvent)
    } catch (error) {
      if (error instanceof ToolError) throw error
      // A wasm program that ran out of memory cannot be used again.
      starting = undefined
      loaded.clear()
      const text = String((error as Error | undefined)?.message ?? error)
      if (/memory|RangeError|allocation/i.test(text)) {
        throw new ToolError(
          'TeX ran out of memory. Close other tabs and try again, or use a computer for big documents.',
          'latex-memory',
          { cause: error },
        )
      }
      throw new ToolError('TeX stopped unexpectedly. Try compiling again.', 'latex-crash', { cause: error })
    }
  },
}

expose(api)

export type LatexWorker = typeof api
