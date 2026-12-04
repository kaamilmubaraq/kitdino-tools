export type TexEngine = 'xelatex' | 'pdflatex' | 'lualatex'

export const TEX_ENGINES: readonly TexEngine[] = ['xelatex', 'pdflatex', 'lualatex']

/** One file of a project. Text files hold a string, everything else (images, fonts, PDFs) holds bytes. */
export interface ProjectFile {
  /** Path inside the project with forward slashes and no leading slash, like `chapters/intro.tex`. */
  path: string
  content: string | Uint8Array
}

export interface Diagnostic {
  severity: 'error' | 'warning' | 'info'
  message: string
  /** Project path of the file TeX was reading, when the log says. */
  file?: string
  line?: number
  /** The file TeX could not find, when that is the problem. */
  missing?: { kind: 'package' | 'class' | 'file' | 'font'; name: string }
}

export interface CompileOptions {
  engine: TexEngine
  /** Project path of the file to compile. */
  main: string
  /** Seconds before the compile is stopped. */
  timeoutSeconds: number
}

/** What the engine tells the page while it works. */
export type EngineEvent =
  | { kind: 'download'; label: string; loaded: number; total: number; bytesPerSecond: number }
  | { kind: 'starting' }
  | { kind: 'pass'; step: number; tool: string }
  | { kind: 'fetched'; label: string }
  | { kind: 'storage'; problem: 'quota' | 'unavailable' }

export interface CompileResult {
  ok: boolean
  /** The PDF, when there is one. A run with errors can still leave a PDF. */
  pdf?: Uint8Array
  /** Gzipped SyncTeX data. */
  synctex?: Uint8Array
  /** The TeX log of the last pass plus bibliography output. */
  log: string
  diagnostics: Diagnostic[]
}
