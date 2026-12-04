import type { PDFDocument, PDFFont, PDFPage } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'
import { throwIfAborted } from '../../shared/options'
import { loadPdf, loadPdfLib, pdfInput, savePdf } from '../shared/load'
import { toPagePlacement, visualSize } from '../shared/placement'
import { allPages, parsePageRanges } from '../shared/ranges'
import type { PagesOptions } from './pages'

/** Red, green and blue from 0 to 255. */
export type Rgb = readonly [number, number, number]

export type StampPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

const GREY: Rgb = [90, 90, 90]

async function embedStampFont(doc: PDFDocument, bold: boolean): Promise<PDFFont> {
  const { StandardFonts } = await loadPdfLib()
  return doc.embedFont(bold ? StandardFonts.HelveticaBold : StandardFonts.Helvetica)
}

/** The built-in font only knows Western European characters; say so instead of printing "?". */
function widthOrExplain(font: PDFFont, text: string, size: number): number {
  const known = new Set(font.getCharacterSet())
  if ([...text].some((char) => !known.has(char.codePointAt(0)!))) {
    throw new ToolError(
      'This text has characters the built-in font cannot draw. Use letters, numbers and common symbols.',
      'pdf-text-unsupported',
    )
  }
  return font.widthOfTextAtSize(text, size)
}

async function pagesToStamp(doc: PDFDocument, selection: string | undefined) {
  const count = doc.getPageCount()
  return selection === undefined ? allPages(count) : parsePageRanges(selection, count)
}

export interface PageNumberOptions extends PagesOptions {
  position?: StampPosition
  /** Text for each page: `{n}` is the page number and `{total}` the page count. Default `{n}`. */
  format?: string
  /** Number shown on the first page of the file. Default 1. */
  firstNumber?: number
  /** Pages that get a number, like `"2-10"`. Default: every page. */
  pages?: string
  /** Size in points. Default 11. */
  fontSize?: number
  /** Distance from the page edge in points. Default 28. */
  margin?: number
  color?: Rgb
}

/** Prints a page number (for example `3 / 10`) on each chosen page. */
export async function addPageNumbers(
  bytes: Uint8Array,
  options: PageNumberOptions = {},
): Promise<Uint8Array> {
  const {
    position = 'bottom-center',
    format = '{n}',
    firstNumber = 1,
    fontSize = 11,
    margin = 28,
    color = GREY,
  } = options
  const { rgb, degrees } = await loadPdfLib()
  const doc = await loadPdf(pdfInput(bytes, options.password))
  const font = await embedStampFont(doc, false)
  const targets = await pagesToStamp(doc, options.pages)
  const total = doc.getPageCount()
  const [vertical, horizontal] = position.split('-') as ['top' | 'bottom', 'left' | 'center' | 'right']

  for (const [step, index] of targets.entries()) {
    throwIfAborted(options.signal)
    const page = doc.getPage(index)
    const label = format.replaceAll('{n}', String(index + firstNumber)).replaceAll('{total}', String(total))
    const size = visualSize(page)
    const width = widthOrExplain(font, label, fontSize)
    const x =
      horizontal === 'left'
        ? margin
        : horizontal === 'right'
          ? size.width - margin - width
          : (size.width - width) / 2
    const y =
      vertical === 'bottom'
        ? margin
        : size.height - margin - font.heightAtSize(fontSize, { descender: false })
    const placed = toPagePlacement(page, { x, y })
    page.drawText(label, {
      x: placed.x,
      y: placed.y,
      size: fontSize,
      font,
      color: rgb(color[0] / 255, color[1] / 255, color[2] / 255),
      rotate: degrees(placed.angle),
    })
    options.onProgress?.((step + 1) / targets.length)
  }
  return savePdf(doc)
}

export interface WatermarkOptions extends PagesOptions {
  /** The words to print across the page. */
  text: string
  /** 0 (invisible) to 1 (solid). Default 0.25. */
  opacity?: number
  /** Counter-clockwise angle of the text in degrees. Default 45. */
  angle?: number
  /** Size in points. Default: as big as fits the page at this angle. */
  fontSize?: number
  color?: Rgb
  bold?: boolean
  /** Pages to mark, like `"1-3"`. Default: every page. */
  pages?: string
}

/** Longest line of text that fits inside a page when turned by `angle` degrees. */
function fittingLength(width: number, height: number, angle: number): number {
  const radians = (angle * Math.PI) / 180
  const along = Math.abs(Math.cos(radians))
  const across = Math.abs(Math.sin(radians))
  return Math.min(
    along > 1e-6 ? (width * 0.85) / along : Infinity,
    across > 1e-6 ? (height * 0.85) / across : Infinity,
  )
}

/** Writes translucent text across the middle of each chosen page. */
export async function addWatermark(bytes: Uint8Array, options: WatermarkOptions): Promise<Uint8Array> {
  const text = options.text.trim()
  if (!text) throw new ToolError('Type the watermark text first.', 'pdf-empty-text')
  const { opacity = 0.25, angle = 45, color = [128, 128, 128], bold = true } = options
  const { rgb, degrees } = await loadPdfLib()
  const doc = await loadPdf(pdfInput(bytes, options.password))
  const font = await embedStampFont(doc, bold)
  const targets = await pagesToStamp(doc, options.pages)
  const unitWidth = widthOrExplain(font, text, 1)

  for (const [step, index] of targets.entries()) {
    throwIfAborted(options.signal)
    const page: PDFPage = doc.getPage(index)
    const size = visualSize(page)
    const fontSize =
      options.fontSize ??
      Math.max(8, Math.min(200, (fittingLength(size.width, size.height, angle) * 0.9) / unitWidth))
    // Place the text's start so its middle lands on the page centre, whatever the angle.
    const radians = (angle * Math.PI) / 180
    const halfLength = (unitWidth * fontSize) / 2
    const halfHeight = font.heightAtSize(fontSize, { descender: false }) / 2
    const placed = toPagePlacement(page, {
      x: size.width / 2 - halfLength * Math.cos(radians) + halfHeight * Math.sin(radians),
      y: size.height / 2 - halfLength * Math.sin(radians) - halfHeight * Math.cos(radians),
    })
    page.drawText(text, {
      x: placed.x,
      y: placed.y,
      size: fontSize,
      font,
      opacity,
      color: rgb(color[0] / 255, color[1] / 255, color[2] / 255),
      rotate: degrees(angle + placed.angle),
    })
    options.onProgress?.((step + 1) / targets.length)
  }
  return savePdf(doc)
}
