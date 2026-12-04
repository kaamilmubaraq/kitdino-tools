import type { PDFDocument, PDFEmbeddedPage, PDFPage } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'
import { throwIfAborted } from '../../shared/options'
import { PAPER } from '../pdf-images/layout'
import { createPdf, loadPdf, loadPdfLib, pdfInput, savePdf } from '../shared/load'
import { cornerForTurn, type Turn, visualSize } from '../shared/placement'
import { allPages, parsePageRanges } from '../shared/ranges'
import type { PagesOptions } from './pages'

/** Several pages per sheet: n-up, booklets. Plus flattening form fields. */

export type SheetSize = 'a4' | 'a3' | 'letter' | 'legal' | 'same'

interface SheetLayout {
  columns: number
  rows: number
  sheetWidth: number
  sheetHeight: number
}

/** Pages per sheet we offer, with the grid each one makes on a landscape sheet. Portrait sheets swap columns and rows. */
const GRIDS = { 2: [2, 1], 4: [2, 2], 6: [3, 2], 9: [3, 3] } as const
export type PagesPerSheet = keyof typeof GRIDS
export const PAGES_PER_SHEET = [2, 4, 6, 9] as const satisfies readonly PagesPerSheet[]

/** The sheet that suits a count: two or six small pages sit best on a landscape sheet, four or nine on a portrait one. */
const defaultLandscape = (perSheet: PagesPerSheet) => perSheet === 2 || perSheet === 6

const sheetDimensions = (size: SheetSize, landscape: boolean, first: { width: number; height: number }) => {
  const base = size === 'same' ? first : PAPER[size]
  const [short, long] = [base.width, base.height].sort((a, b) => a - b) as [number, number]
  return landscape ? { sheetWidth: long, sheetHeight: short } : { sheetWidth: short, sheetHeight: long }
}

/** Draws pages (null leaves a cell empty) in rows, left to right, top to bottom, on as many new sheets as it takes. */
async function drawSheets(
  source: PDFDocument,
  entries: readonly (PDFPage | null)[],
  layout: SheetLayout,
  style: { margin: number; gap: number; border: boolean },
  options: PagesOptions,
): Promise<Uint8Array> {
  const { degrees, rgb } = await loadPdfLib()
  const out = await createPdf()
  const title = source.getTitle()
  if (title) out.setTitle(title)
  const { columns, rows, sheetWidth, sheetHeight } = layout
  const perSheet = columns * rows
  const cellWidth = (sheetWidth - 2 * style.margin - (columns - 1) * style.gap) / columns
  const cellHeight = (sheetHeight - 2 * style.margin - (rows - 1) * style.gap) / rows
  if (!(cellWidth > 1 && cellHeight > 1)) {
    throw new ToolError('The margins leave no room for the pages. Make them smaller.', 'pdf-sheet-margin')
  }

  const sheets = Math.ceil(entries.length / perSheet)
  for (let sheetIndex = 0; sheetIndex < sheets; sheetIndex++) {
    throwIfAborted(options.signal)
    const sheet = out.addPage([sheetWidth, sheetHeight])
    const picks = entries.slice(sheetIndex * perSheet, (sheetIndex + 1) * perSheet)
    const embedded: (PDFEmbeddedPage | null)[] = await Promise.all(
      picks.map((page) => (page ? out.embedPage(page) : null)),
    )
    for (const [cell, page] of picks.entries()) {
      const left = style.margin + (cell % columns) * (cellWidth + style.gap)
      const top = style.margin + Math.floor(cell / columns) * (cellHeight + style.gap)
      if (style.border) {
        sheet.drawRectangle({
          x: left,
          y: sheetHeight - top - cellHeight,
          width: cellWidth,
          height: cellHeight,
          borderColor: rgb(0.75, 0.75, 0.75),
          borderWidth: 0.5,
        })
      }
      const content = embedded[cell]
      if (!page || !content) continue
      // Fit the page as displayed (after its own /Rotate) inside the cell, centred, never stretched.
      const visual = visualSize(page)
      const scale = Math.min(cellWidth / visual.width, cellHeight / visual.height)
      const shown = { width: visual.width * scale, height: visual.height * scale }
      const turn = visual.rotation as Turn
      const box = {
        x: left + (cellWidth - shown.width) / 2,
        y: sheetHeight - top - cellHeight + (cellHeight - shown.height) / 2,
        ...shown,
      }
      sheet.drawPage(content, { ...cornerForTurn(box, turn), rotate: degrees(-turn) })
    }
    options.onProgress?.((sheetIndex + 1) / sheets)
  }
  return savePdf(out)
}

export interface NUpOptions extends PagesOptions {
  /** How many pages share one sheet: 2, 4, 6 or 9. Default 2. */
  perSheet?: PagesPerSheet
  /** Default `a4`. `same` uses the size of the first page. */
  sheet?: SheetSize
  /** Default: landscape for 2 and 6 pages, portrait for 4 and 9. */
  orientation?: 'portrait' | 'landscape'
  /** Space round the edge of the sheet in points. Default 18. */
  margin?: number
  /** Space between pages in points. Default 8. */
  gap?: number
  /** Draw a thin frame round each page. Default false. */
  border?: boolean
  /** Pages to place, like `"1-6"`. Default: every page. */
  pages?: string
}

const gridFor = (perSheet: PagesPerSheet, landscape: boolean) => {
  const [long, short] = GRIDS[perSheet]
  return landscape ? { columns: long, rows: short } : { columns: short, rows: long }
}

/** Puts several pages on each sheet, so a printout uses less paper. */
export async function nUpPdf(bytes: Uint8Array, options: NUpOptions = {}): Promise<Uint8Array> {
  const { perSheet = 2, sheet = 'a4', margin = 18, gap = 8, border = false } = options
  if (!(perSheet in GRIDS)) throw new ToolError('Choose 2, 4, 6 or 9 pages per sheet.', 'pdf-n-up')
  const doc = await loadPdf(pdfInput(bytes, options.password))
  const indexes = options.pages?.trim()
    ? parsePageRanges(options.pages, doc.getPageCount())
    : allPages(doc.getPageCount())
  const landscape =
    (options.orientation ?? (defaultLandscape(perSheet) ? 'landscape' : 'portrait')) === 'landscape'
  const first = doc.getPage(indexes[0] ?? 0)
  return drawSheets(
    doc,
    indexes.map((index) => doc.getPage(index)),
    { ...gridFor(perSheet, landscape), ...sheetDimensions(sheet, landscape, visualSize(first)) },
    { margin, gap, border },
    options,
  )
}

/**
 * The page order for a saddle-stitched booklet: print double-sided, fold the stack in half and staple the fold.
 * `null` is a blank page that pads the count to a multiple of 4. Sheets come in pairs: front, then back.
 */
export function bookletOrder(pageCount: number): (number | null)[] {
  const padded = Math.ceil(pageCount / 4) * 4
  const at = (index: number) => (index < pageCount ? index : null)
  const order: (number | null)[] = []
  for (let sheet = 0; sheet < padded / 4; sheet++) {
    // Front: last page of the stack on the left, first on the right. Back: the next two in.
    order.push(at(padded - 1 - 2 * sheet), at(2 * sheet), at(2 * sheet + 1), at(padded - 2 - 2 * sheet))
  }
  return order
}

export interface BookletOptions extends PagesOptions {
  /** Default `a4`. The sheet is landscape, so each page is half of it. */
  sheet?: SheetSize
  margin?: number
}

/** Rearranges pages two to a sheet so that folding the printout makes a booklet in reading order. */
export async function bookletPdf(bytes: Uint8Array, options: BookletOptions = {}): Promise<Uint8Array> {
  const { sheet = 'a4', margin = 12 } = options
  const doc = await loadPdf(pdfInput(bytes, options.password))
  const pages = doc.getPages()
  return drawSheets(
    doc,
    bookletOrder(pages.length).map((index) => (index === null ? null : (pages[index] ?? null))),
    { columns: 2, rows: 1, ...sheetDimensions(sheet, true, visualSize(pages[0] as PDFPage)) },
    { margin, gap: 0, border: false },
    options,
  )
}

export interface FlattenResult {
  bytes: Uint8Array
  /** How many form fields were turned into plain page content. 0 when the file has none. */
  fields: number
}

/** Turns form fields (text boxes, ticks, drop-downs) into plain page content, so they can no longer be edited. */
export async function flattenPdf(bytes: Uint8Array, options: PagesOptions = {}): Promise<FlattenResult> {
  const doc = await loadPdf(pdfInput(bytes, options.password))
  const form = doc.getForm()
  const fields = form.getFields().length
  if (fields > 0) {
    try {
      form.flatten()
    } catch (error) {
      throw new ToolError(
        'A form field has text the built-in font cannot draw, so it could not be flattened.',
        'pdf-flatten',
        { cause: error },
      )
    }
  }
  return { bytes: await savePdf(doc), fields }
}
