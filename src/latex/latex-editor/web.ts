/**
 * The page side of the LaTeX compiler: starts the worker, runs a compile with a time limit and a way to stop it,
 * and reports what the engine has stored on the device.
 */

import { proxy, wrap } from 'comlink'
import { ToolError } from '../../shared/errors'
import { ENGINE_VERSION } from './assets'
import type { CompileOptions, CompileResult, EngineEvent, ProjectFile } from './types'
import type { LatexWorker } from './worker'

export type { LatexWorker } from './worker'

const READY_KEY = 'kitdino:latex:engine-ready'

const rememberEngine = () => {
  try {
    localStorage.setItem(READY_KEY, ENGINE_VERSION)
  } catch {
    // Private mode: the page just asks again next time.
  }
}

export interface Compiler {
  /** Downloads and starts the engine ahead of the first compile. */
  warmUp: (onEvent: (event: EngineEvent) => void) => Promise<void>
  /** Compiles. Rejects with a `ToolError` on a time-out, a stop or a crash. */
  compile: (
    files: ProjectFile[],
    options: CompileOptions,
    onEvent: (event: EngineEvent) => void,
  ) => Promise<CompileResult>
  /** Stops the running compile. */
  stop: () => void
  /** Throws the worker away (frees its memory). */
  dispose: () => void
}

/**
 * Makes a compiler. `startWorker` gives the worker class (the page passes `import('…/worker?worker')`, so the
 * bundler sees it); nothing is loaded until the first call.
 */
export function createCompiler(startWorker: () => Promise<new () => Worker>): Compiler {
  let worker: Worker | undefined
  let api: ReturnType<typeof wrap<LatexWorker>> | undefined
  let abort: ((error: ToolError) => void) | undefined

  const dispose = () => {
    worker?.terminate()
    worker = undefined
    api = undefined
  }

  const open = async () => {
    if (!api) {
      const WorkerClass = await startWorker()
      worker = new WorkerClass()
      api = wrap<LatexWorker>(worker)
    }
    return api
  }

  /**
   * Runs `job` and gives up (with the worker thrown away) when `stop` is called. With `seconds`, the clock starts
   * when TeX starts its first pass (`start()`), so downloading the engine never counts against the limit.
   */
  const guarded = <T>(
    job: (remote: ReturnType<typeof wrap<LatexWorker>>, start: () => void) => Promise<T>,
    seconds?: number,
  ) =>
    new Promise<T>((resolve, reject) => {
      let finished = false
      let timer: ReturnType<typeof setTimeout> | undefined
      const finish = (action: () => void) => {
        if (finished) return
        finished = true
        clearTimeout(timer)
        abort = undefined
        action()
      }
      const cancel = (error: ToolError) =>
        finish(() => {
          dispose()
          reject(error)
        })
      abort = cancel
      const start = () => {
        if (!seconds || timer) return
        timer = setTimeout(
          () =>
            cancel(
              new ToolError(
                `This compile took longer than ${seconds} seconds and was stopped. A loop in the document, such as a macro that calls itself, can cause this. Raise the limit in the menu if the document is just big.`,
                'latex-timeout',
              ),
            ),
          seconds * 1000,
        )
      }
      open()
        .then((remote) => job(remote, start))
        .then(
          (value) => finish(() => resolve(value)),
          (error) => finish(() => reject(error)),
        )
    })

  return {
    warmUp: (onEvent) => guarded((remote) => remote.warmUp(proxy(onEvent))).then(rememberEngine),
    compile: (files, options, onEvent) =>
      guarded(
        (remote, start) =>
          remote.compile(
            { files, main: options.main, engine: options.engine },
            proxy((event: EngineEvent) => {
              if (event.kind === 'pass') start()
              onEvent(event)
            }),
          ),
        options.timeoutSeconds,
      ).then((result) => {
        rememberEngine()
        return result
      }),
    stop: () => abort?.(new ToolError('Stopped.', 'latex-stopped')),
    dispose,
  }
}

/** Whether this browser has downloaded the engine before. A quick hint for the first screen, not a guarantee. */
export const engineWasDownloaded = () => {
  try {
    return localStorage.getItem(READY_KEY) === ENGINE_VERSION
  } catch {
    return false
  }
}

/**
 * True when this browser once had the engine but the files are gone (it cleaned up the site's storage). Clears
 * the hint so the page stops expecting a quick start.
 */
export async function engineWasEvicted(): Promise<boolean> {
  if (!engineWasDownloaded()) return false
  try {
    const names = await caches.keys()
    if (names.some((name) => name.startsWith('kitdino-latex-'))) return false
    localStorage.removeItem(READY_KEY)
    return true
  } catch {
    return false
  }
}

export interface StorageUse {
  usedBytes: number
  quotaBytes: number
}

/** How much the browser stores for this site, and how much it allows. */
export async function storageUse(): Promise<StorageUse | undefined> {
  try {
    const { usage, quota } = await navigator.storage.estimate()
    return { usedBytes: usage ?? 0, quotaBytes: quota ?? 0 }
  } catch {
    return undefined
  }
}

/** Deletes the engine and TeX files this tool downloaded. The page must dispose its compiler first. */
export async function clearEngineCache(): Promise<void> {
  const names = await caches.keys()
  await Promise.all(
    names.filter((name) => name.startsWith('kitdino-latex-')).map((name) => caches.delete(name)),
  )
  await new Promise<void>((resolve) => {
    const request = indexedDB.deleteDatabase('EM_PRELOAD_CACHE')
    request.onsuccess = request.onerror = request.onblocked = () => resolve()
  })
  localStorage.removeItem(READY_KEY)
}
