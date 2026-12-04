/**
 * Where the TeX engine comes from, and how big each download is.
 *
 * The engine is BusyTeX (TeX Live compiled to WebAssembly). Its files are NOT part of this package or of the
 * website build: the page fetches them at run time from a public host and the browser keeps them. They are GPL and
 * AGPL programs (see README.md), so they stay separate, unmodified files.
 */

/**
 * Folder that serves the engine files: kitdino's own copy (Cloudflare R2, `tex.kitdino.com`) of the unmodified
 * TeXlyre-BusyTeX 1.4.1 release, in a folder named for that version. Its CORS rule lets kitdino.com read it. The
 * large files are stored gzip-encoded, so they download smaller and the browser unpacks them to the exact original
 * bytes.
 */
export const ENGINE_BASE_URL = 'https://tex.kitdino.com/busytex-1.4.1'

/** The TeX Live release the files are built from, so a cache from an older build is dropped. */
export const ENGINE_VERSION = 'texlyre-busytex-1.4.1'

export type PackageSetId = 'basic' | 'recommended' | 'extra'

export interface DownloadItem {
  /** File name on the host. */
  file: string
  /** Bytes, as the host reports them. */
  bytes: number
}

/** The engine itself: the WebAssembly program and its loader. Always needed. */
export const ENGINE_CORE: readonly DownloadItem[] = [
  { file: 'busytex.js', bytes: 95_340 },
  { file: 'busytex.wasm', bytes: 32_507_525 },
  { file: 'busytex_pipeline.js', bytes: 19_163 },
  { file: 'busytex_biber.js', bytes: 1_769 },
]

/**
 * TeX file sets. `basic` has LaTeX itself and the common packages; `recommended` adds beamer, biblatex,
 * fontspec, polyglossia and more; `extra` adds the long tail (pgfplots, tcolorbox, many fonts). They load in
 * that order of need, and only when a project asks for a file the loaded sets lack.
 */
export const PACKAGE_SETS: Record<
  PackageSetId,
  { script: string; data: string; bytes: number; label: string }
> = {
  basic: {
    script: 'texlive-basic.js',
    data: 'texlive-basic.data',
    bytes: 94_751_189,
    label: 'core TeX files',
  },
  recommended: {
    script: 'texlive-recommended.js',
    data: 'texlive-recommended.data',
    bytes: 204_913_453,
    label: 'recommended TeX packages',
  },
  extra: {
    script: 'texlive-extra.js',
    data: 'texlive-extra.data',
    bytes: 348_411_647,
    label: 'extra TeX packages',
  },
}

/** Biber (for biblatex) is its own WebAssembly program, fetched the first time a project needs it. */
export const BIBER_FILES: readonly DownloadItem[] = [
  { file: 'biber.js', bytes: 847_904 },
  { file: 'biber.wasm', bytes: 9_644_474 },
  { file: 'biber.data', bytes: 21_079_910 },
]

export const PACKAGE_SET_ORDER: readonly PackageSetId[] = ['basic', 'recommended', 'extra']

const sum = (items: readonly { bytes: number }[]) => items.reduce((total, item) => total + item.bytes, 0)

/** What the first compile downloads: the engine plus the basic set. */
export const FIRST_DOWNLOAD_BYTES = sum(ENGINE_CORE) + PACKAGE_SETS.basic.bytes
export const BIBER_BYTES = sum(BIBER_FILES)
