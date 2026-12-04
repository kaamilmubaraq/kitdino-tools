import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate'
import { ToolError } from '../../shared/errors'
import type { ProjectFile, TexEngine } from './types'

const TEXT_EXTENSIONS = new Set([
  'tex',
  'bib',
  'sty',
  'cls',
  'bst',
  'bbx',
  'cbx',
  'lbx',
  'def',
  'cfg',
  'clo',
  'fd',
  'ist',
  'ltx',
  'tikz',
  'txt',
  'md',
  'csv',
  'dat',
  'json',
  'xml',
  'html',
  'sh',
  'py',
  'r',
  'log',
])

const extensionOf = (path: string) => (path.includes('.') ? (path.split('.').pop() ?? '').toLowerCase() : '')

/** Whether the editor can show this file as text. */
export const isTextPath = (path: string) => TEXT_EXTENSIONS.has(extensionOf(path))

export const isImagePath = (path: string) =>
  ['png', 'jpg', 'jpeg', 'pdf', 'svg', 'gif', 'webp'].includes(extensionOf(path))

/**
 * Cleans a path typed by a person or read from a zip: forward slashes, no leading slash, no `.` or `..` parts.
 * Spaces and non-ASCII letters are kept (and composed to NFC, so a Mac name matches the one in the .tex file).
 */
export function normalizePath(raw: string): string {
  const parts = raw
    .normalize('NFC')
    .replaceAll('\\', '/')
    .split('/')
    .map((part) => part.trim())
    .filter((part) => part && part !== '.')
  if (parts.includes('..')) throw new ToolError('A file path cannot contain "..".', 'latex-bad-path')
  const path = parts.join('/')
  if (!path) throw new ToolError('Type a file name.', 'latex-bad-path')
  return path
}

const decoder = new TextDecoder('utf-8', { fatal: true })

/** Reads bytes as a project file: text files become strings when they are valid UTF-8. */
export function fileFromBytes(path: string, bytes: Uint8Array): ProjectFile {
  if (isTextPath(path)) {
    try {
      return { path, content: decoder.decode(bytes) }
    } catch {
      // Not UTF-8 (an old Latin-1 .bib, say): keep the bytes so nothing is lost.
    }
  }
  return { path, content: bytes }
}

const JUNK = [
  /(^|\/)__MACOSX(\/|$)/,
  /(^|\/)\.DS_Store$/,
  /(^|\/)Thumbs\.db$/i,
  /(^|\/)\.git(\/|$)/,
  /(^|\/)\._[^/]*$/,
]

/** Biggest project we accept, so a mistaken zip cannot freeze the tab. */
export const MAX_PROJECT_BYTES = 200 * 1024 * 1024

/**
 * Reads a zip into project files. Skips macOS and Windows junk, and removes the one top folder most zips have
 * (`my-paper/main.tex` becomes `main.tex`).
 */
export function importZip(bytes: Uint8Array): ProjectFile[] {
  let entries: Record<string, Uint8Array>
  try {
    entries = unzipSync(bytes, {
      filter: (file) => !file.name.endsWith('/') && !JUNK.some((p) => p.test(file.name)),
    })
  } catch (cause) {
    throw new ToolError('This does not look like a zip file, or it is damaged.', 'latex-bad-zip', { cause })
  }
  const names = Object.keys(entries)
  if (names.length === 0) throw new ToolError('This zip has no files in it.', 'latex-empty-zip')
  const total = names.reduce((sum, name) => sum + (entries[name]?.length ?? 0), 0)
  if (total > MAX_PROJECT_BYTES)
    throw new ToolError('This project is over 200 MB. Remove big files first.', 'latex-too-big')

  const cleaned = names.map((name) => normalizePath(name))
  const tops = new Set(cleaned.map((name) => name.split('/')[0]))
  const strip = tops.size === 1 && cleaned.every((name) => name.includes('/')) ? `${[...tops][0]}/` : ''
  return names.map((name, at) => {
    const path = (cleaned[at] ?? name).slice(strip.length)
    return fileFromBytes(path, entries[name] as Uint8Array)
  })
}

/** Packs a project into a zip. */
export function exportZip(files: readonly ProjectFile[]): Uint8Array {
  const tree: Record<string, Uint8Array> = {}
  for (const file of files)
    tree[file.path] = typeof file.content === 'string' ? strToU8(file.content) : file.content
  return zipSync(tree, { level: 6 })
}

export const bytesOf = (file: ProjectFile): Uint8Array =>
  typeof file.content === 'string' ? strToU8(file.content) : file.content

export const textOf = (file: ProjectFile): string =>
  typeof file.content === 'string' ? file.content : strFromU8(file.content)

/** Puts a copy of `name` that is not taken yet: `figure.png` then `figure 2.png`. */
export function uniquePath(path: string, taken: ReadonlySet<string>): string {
  if (!taken.has(path)) return path
  const dot = path.lastIndexOf('.')
  const stem = dot > path.lastIndexOf('/') ? path.slice(0, dot) : path
  const ext = dot > path.lastIndexOf('/') ? path.slice(dot) : ''
  for (let n = 2; ; n++) if (!taken.has(`${stem} ${n}${ext}`)) return `${stem} ${n}${ext}`
}

/** The file to compile: one with `\documentclass`, preferring `main.tex`. */
export function detectMainFile(files: readonly ProjectFile[]): string | undefined {
  const tex = files.filter((file) => file.path.endsWith('.tex') && typeof file.content === 'string')
  const roots = tex.filter((file) => /\\documentclass/.test(stripComments(file.content as string)))
  const named = (list: readonly ProjectFile[]) => list.find((file) => file.path === 'main.tex')
  return (named(roots) ?? roots[0] ?? named(tex) ?? tex[0])?.path
}

const stripComments = (tex: string) => tex.replace(/(^|[^\\])%.*$/gm, '$1')

export interface ProjectScan {
  packages: string[]
  classes: string[]
  usesBiblatex: boolean
  /** The biblatex backend: biber unless the project asks for bibtex. */
  biblatexBackend: 'biber' | 'bibtex'
  usesBibtex: boolean
  usesMakeindex: boolean
}

/** Looks through every .tex and .sty file for what the build needs. */
export function scanProject(files: readonly ProjectFile[]): ProjectScan {
  const packages = new Set<string>()
  const classes = new Set<string>()
  let biblatexBackend: 'biber' | 'bibtex' = 'biber'
  let usesBibtex = false
  let usesBiblatex = false
  let usesMakeindex = false
  for (const file of files) {
    if (!/\.(tex|sty|cls)$/.test(file.path) || typeof file.content !== 'string') continue
    const text = stripComments(file.content)
    for (const match of text.matchAll(/\\(?:usepackage|RequirePackage)\s*(?:\[([^\]]*)\])?\s*\{([^}]*)\}/g)) {
      for (const name of (match[2] ?? '').split(',')) if (name.trim()) packages.add(name.trim())
      if (/(^|,)\s*biblatex\s*(,|$)/.test(match[2] ?? '')) {
        usesBiblatex = true
        if (/backend\s*=\s*bibtex/.test(match[1] ?? '')) biblatexBackend = 'bibtex'
      }
    }
    for (const match of text.matchAll(/\\documentclass\s*(?:\[[^\]]*\])?\s*\{([^}]*)\}/g)) {
      if (match[1]) classes.add(match[1].trim())
    }
    if (/\\bibliography\s*\{/.test(text)) usesBibtex = true
    if (/\\(makeindex|printindex|makeglossaries)\b/.test(text)) usesMakeindex = true
  }
  return {
    packages: [...packages],
    classes: [...classes],
    usesBiblatex,
    biblatexBackend,
    usesBibtex: usesBibtex || (usesBiblatex && biblatexBackend === 'bibtex'),
    usesMakeindex,
  }
}

/** A plain-words problem with the chosen engine, or `undefined` when it looks fine. */
export function engineProblem(scan: ProjectScan, engine: TexEngine): string | undefined {
  if (scan.packages.includes('minted')) {
    return 'The minted package needs a program that runs outside the browser, so it cannot work here. Use the listings package instead.'
  }
  const needsUnicodeEngine = scan.packages.some((name) =>
    ['fontspec', 'polyglossia', 'unicode-math', 'xeCJK', 'luatexja'].includes(name),
  )
  if (needsUnicodeEngine && engine === 'pdflatex') {
    return 'This project uses fontspec or polyglossia, which need XeLaTeX or LuaLaTeX. Pick one of them in the menu.'
  }
  return undefined
}

/**
 * Words in the text of a document, the way a person counts them: no commands, comments, preamble or maths.
 * It is an estimate, not an exact count.
 */
export function countWords(tex: string): number {
  let text = stripComments(tex)
  const begin = text.indexOf('\\begin{document}')
  if (begin >= 0) text = text.slice(begin + '\\begin{document}'.length)
  text = text.replace(/\\end\{document\}[\s\S]*$/, '')
  text = text
    .replace(
      /\\begin\{(equation|align|gather|multline|eqnarray|displaymath|tikzpicture|lstlisting|verbatim)\*?\}[\s\S]*?\\end\{\1\*?\}/g,
      ' ',
    )
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\\\[[\s\S]*?\\\]/g, ' ')
    .replace(/\$[^$]*\$/g, ' ')
    .replace(
      /\\(?:cite|ref|eqref|label|includegraphics|input|include|usepackage|bibliography|bibliographystyle|url|pageref)\*?(?:\[[^\]]*\])?\{[^}]*\}/g,
      ' ',
    )
    .replace(/\\(?:begin|end)\{[^}]*\}/g, ' ')
    .replace(/\\[A-Za-z]+\*?/g, ' ')
    .replace(/[{}[\]\\&_^~#]/g, ' ')
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length
}

export interface OverleafForm {
  action: string
  fields: [string, string][]
}

const toBase64 = (bytes: Uint8Array) => {
  let binary = ''
  for (let at = 0; at < bytes.length; at += 0x8000)
    binary += String.fromCharCode(...bytes.subarray(at, at + 0x8000))
  return btoa(binary)
}

/** The fields of Overleaf's public "open in Overleaf" form, with every file as a data link. */
export function overleafForm(files: readonly ProjectFile[], engine: TexEngine, main: string): OverleafForm {
  const fields: [string, string][] = []
  for (const file of files) {
    fields.push(['snip_uri[]', `data:application/octet-stream;base64,${toBase64(bytesOf(file))}`])
    fields.push(['snip_name[]', file.path])
  }
  fields.push(['engine', engine === 'pdflatex' ? 'pdflatex' : engine === 'lualatex' ? 'lualatex' : 'xelatex'])
  fields.push(['main_document', main])
  return { action: 'https://www.overleaf.com/docs', fields }
}

/** The text of the main file with every `\input` and `\include` replaced by that file's text, for counting words. */
export function expandInputs(files: readonly ProjectFile[], main: string): string {
  const byPath = new Map(files.map((file) => [file.path, file]))
  const find = (name: string, from: string) => {
    const folder = from.includes('/') ? from.slice(0, from.lastIndexOf('/') + 1) : ''
    for (const base of [folder, '']) {
      for (const candidate of [`${base}${name}`, `${base}${name}.tex`]) {
        const hit = byPath.get(candidate)
        if (hit && typeof hit.content === 'string') return hit
      }
    }
    return undefined
  }
  const expand = (path: string, depth: number): string => {
    const file = byPath.get(path)
    if (!file || typeof file.content !== 'string') return ''
    if (depth > 10) return file.content
    return file.content.replace(/\\(?:input|include)\s*\{([^}]+)\}/g, (whole, name: string) => {
      const next = find(name.trim(), path)
      return next ? expand(next.path, depth + 1) : whole
    })
  }
  return expand(main, 0)
}
