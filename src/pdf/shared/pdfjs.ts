/// <reference path="./pdfjs-worker.d.ts" />
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from 'pdfjs-dist'
import { ToolError } from '../../shared/errors'
import { CORRUPT_MESSAGE, ENCRYPTED_MESSAGE, type PdfInput, WRONG_PASSWORD_MESSAGE } from './load'

/** Where the browser can fetch pdf.js data files (copy them from `node_modules/pdfjs-dist`). */
export interface PdfjsAssets {
  /** The `standard_fonts/` folder, for PDFs that use Helvetica, Times and other built-in fonts. */
  standardFontDataUrl?: string
  /** The `cmaps/` folder, for PDFs with Chinese, Japanese or Korean text. */
  cMapUrl?: string
  /** The `wasm/` folder, for JPEG 2000 and JBIG2 images. */
  wasmUrl?: string
  /** The `iccs/` folder, for colour profiles. */
  iccUrl?: string
}

let assets: PdfjsAssets = {}

/** Sets where pdf.js data files live. Optional: without it rare fonts and image types may not render. */
export const configurePdfjs = (options: PdfjsAssets) => {
  assets = options
}

/**
 * Loads pdf.js (the legacy build, which also runs on older iPhones) on first use.
 * The parser runs in the same thread as the caller, so call this from a Web Worker for big files.
 */
export async function loadPdfjs() {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const scope = globalThis as { pdfjsWorker?: unknown }
  scope.pdfjsWorker ??= await import('pdfjs-dist/legacy/build/pdf.worker.mjs')
  return pdfjs
}

/** An opened document plus a way to free it. */
export interface OpenedPdf {
  doc: PDFDocumentProxy
  close: () => Promise<void>
}

/** Opens a PDF with pdf.js, turning its errors into friendly {@link ToolError}s. */
export async function openPdfjs(input: PdfInput, extra: { CanvasFactory?: object } = {}): Promise<OpenedPdf> {
  const pdfjs = await loadPdfjs()
  const { bytes, password } = input instanceof Uint8Array ? { bytes: input, password: undefined } : input
  // pdf.js takes ownership of the buffer it is given, so hand it a copy.
  const task: PDFDocumentLoadingTask = pdfjs.getDocument({
    data: bytes.slice(),
    verbosity: 0,
    ...(password === undefined ? {} : { password }),
    ...assets,
    ...extra,
  })
  try {
    const doc = await task.promise
    return { doc, close: () => task.destroy() }
  } catch (error) {
    await task.destroy()
    const name = (error as { name?: string } | null)?.name
    if (name === 'PasswordException') {
      const wrong = (error as { code?: number }).code === pdfjs.PasswordResponses.INCORRECT_PASSWORD
      throw wrong
        ? new ToolError(WRONG_PASSWORD_MESSAGE, 'pdf-wrong-password', { cause: error })
        : new ToolError(ENCRYPTED_MESSAGE, 'pdf-encrypted', { cause: error })
    }
    throw new ToolError(CORRUPT_MESSAGE, 'pdf-corrupt', { cause: error })
  }
}
