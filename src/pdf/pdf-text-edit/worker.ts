import wasmUrl from '@embedpdf/pdfium/pdfium.wasm?url'
import { expose } from 'comlink'
import {
  applyLineEdits,
  createTextEditor,
  type LineEdit,
  type OpenedPdf,
  readLines,
  type TextEditor,
} from './index'

let editor: TextEditor | undefined
let opened: OpenedPdf | undefined

const current = () => {
  if (!opened) throw new Error('Open a PDF first.')
  return opened
}

/**
 * Reads and rewrites the text of a PDF off the main thread. PDFium (about 4.6 MB) is fetched on the first `open`.
 * To cancel, terminate the worker.
 */
const api = {
  /** Opens a PDF and drops the one opened before. */
  async open(bytes: Uint8Array, password?: string) {
    editor ??= await createTextEditor(await (await fetch(wasmUrl)).arrayBuffer())
    opened?.close()
    opened = editor.open(bytes, password)
    return { pageCount: opened.pageCount }
  },

  /** The lines of text on a page (zero-based). */
  lines: (page: number) => readLines(current(), page),

  /** Writes the changed lines into the opened PDF. `bytes` is the new file, or missing when nothing changed. */
  apply: (edits: LineEdit[]) => applyLineEdits(current(), edits),

  close() {
    opened?.close()
    opened = undefined
  },
}

export type PdfTextEditWorkerApi = typeof api

expose(api)
