/**
 * pdf-text-edit: change the words that are already in a PDF.
 *
 * The page's text objects are rewritten inside the file (PDFium's page-object API), so the old words are gone from the
 * content, not hidden under a box. See README.md.
 */
import { loadPdfium, type OpenedPdf, openPdf, type TextEdit } from './pdfium'
import { groupLines, type TextLine } from './text'

export type { EditReport, OpenedPdf, TextEdit } from './pdfium'
export type { EditStrategy, TextLine, TextRun } from './text'

import type { chooseStrategy } from './text'

export { chooseStrategy, groupLines, standardFontFor, unsupportedCharacters } from './text'

/** What the page sends to change a line: the line as read (see `readLines`) and the words that replace it. */
export interface LineEdit {
  page: number
  line: TextLine
  text: string
}

/** The change as PDFium needs it. A line left as it was gives nothing. */
export function toTextEdits(edits: readonly LineEdit[]): TextEdit[] {
  return edits
    .filter(({ line, text }) => text !== line.text)
    .map(({ page, line, text }) => ({
      page,
      runIndexes: line.runs.map((run) => run.index),
      originalText: line.text,
      text,
    }))
}

export interface TextEditor {
  /** Opens a PDF. Only one is kept open at a time per call; close it when done. */
  open: (bytes: Uint8Array, password?: string) => OpenedPdf
}

/** Starts the editor. `wasmBinary` is the content of `@embedpdf/pdfium/pdfium.wasm`. */
export async function createTextEditor(wasmBinary: ArrayBuffer | Uint8Array): Promise<TextEditor> {
  const pdfium = await loadPdfium(wasmBinary)
  return { open: (bytes, password) => openPdf(pdfium, bytes, password) }
}

/** The lines of text on one page of an opened PDF. */
export const readLines = (opened: OpenedPdf, page: number): TextLine[] => groupLines(opened.runs(page))

/** Writes the line changes into an opened PDF and returns the new file. */
export function applyLineEdits(
  opened: OpenedPdf,
  edits: readonly LineEdit[],
  decide?: typeof chooseStrategy,
) {
  const report = opened.edit(toTextEdits(edits), decide)
  return { report, bytes: report.applied > 0 ? opened.save() : undefined }
}
