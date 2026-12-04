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

/** The three families every PDF viewer has built in. */
export type StampFont = 'sans' | 'serif' | 'mono'

async function embedStampFont(doc: PDFDocument, family: StampFont, bold: boolean): Promise<PDFFont> {
  const { StandardFonts } = await loadPdfLib()
  const fonts = {
    sans: [StandardFonts.Helvetica, StandardFonts.HelveticaBold],
    serif: [StandardFonts.TimesRoman, StandardFonts.TimesRomanBold],
    mono: [StandardFonts.Courier, StandardFonts.CourierBold],
  } as const
  return doc.embedFont(fonts[family][bold ? 1 : 0])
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

/** How the number itself is written: `1`, `i` and `A`. */
export type NumberStyle = 'arabic' | 'roman' | 'letters'

const ROMAN: readonly (readonly [number, string])[] = [
  [1000, 'm'],
  [900, 'cm'],
  [500, 'd'],
  [400, 'cd'],
  [100, 'c'],
  [90, 'xc'],
  [50, 'l'],
  [40, 'xl'],
  [10, 'x'],
  [9, 'ix'],
  [5, 'v'],
  [4, 'iv'],
  [1, 'i'],
]

/** Lower-case Roman numerals: 4 is `iv`. Numbers below 1 fall back to plain digits. */
const toRoman = (value: number): string => {
  if (value < 1 || value >= 4000) return String(value)
  let rest = value
  return ROMAN.reduce((text, [size, symbol]) => {
    const times = Math.floor(rest / size)
    rest -= times * size
    return text + symbol.repeat(times)
  }, '')
}

/** Spreadsheet-style letters: 1 is `A`, 27 is `AA`. Numbers below 1 fall back to plain digits. */
const toLetters = (value: number): string => {
  if (value < 1) return String(value)
  let text = ''
  for (let rest = value; rest > 0; rest = Math.floor((rest - 1) / 26)) {
    text = String.fromCharCode(65 + ((rest - 1) % 26)) + text
  }
  return text
}

/** Writes a page number in the chosen style; `digits` pads plain numbers with zeros (Bates style: `000042`). */
export function formatPageNumber(value: number, style: NumberStyle = 'arabic', digits = 0): string {
  if (style === 'roman') return toRoman(value)
  if (style === 'letters') return toLetters(value)
  return digits > 0 && value >= 0 ? String(value).padStart(digits, '0') : String(value)
}

export interface PageNumberOptions extends PagesOptions {
  position?: StampPosition
  /** Text for each page: `{n}` is the page number, `{total}` the page count and `{date}` today as 2026-12-04. Default `{n}`. */
  format?: string
  /** `arabic` (1, 2), `roman` (i, ii) or `letters` (A, B). Default `arabic`. */
  style?: NumberStyle
  /** Pad numbers with zeros to this many digits, for Bates numbering. Default 0. */
  digits?: number
  font?: StampFont
  /** Today's date for `{date}`. Default: now. */
  today?: Date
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
    style = 'arabic',
    digits = 0,
    font: family = 'sans',
    today = new Date(),
    firstNumber = 1,
    fontSize = 11,
    margin = 28,
    color = GREY,
  } = options
  const { rgb, degrees } = await loadPdfLib()
  const doc = await loadPdf(pdfInput(bytes, options.password))
  const font = await embedStampFont(doc, family, false)
  const targets = await pagesToStamp(doc, options.pages)
  const total = doc.getPageCount()
  const date = today.toISOString().slice(0, 10)
  const [vertical, horizontal] = position.split('-') as ['top' | 'bottom', 'left' | 'center' | 'right']

  for (const [step, index] of targets.entries()) {
    throwIfAborted(options.signal)
    const page = doc.getPage(index)
    const label = format
      .replaceAll('{n}', formatPageNumber(index + firstNumber, style, digits))
      .replaceAll('{total}', String(total))
      .replaceAll('{date}', date)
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

/** Where a single watermark sits; `center` is the middle of the page. */
export type WatermarkPosition = 'center' | StampPosition

export interface WatermarkOptions extends PagesOptions {
  /** The words to print. Needed unless `image` is given. */
  text?: string
  /** A PNG or JPG logo to stamp instead of words. */
  image?: Uint8Array
  /** 0 (invisible) to 1 (solid). Default 0.25. */
  opacity?: number
  /** Counter-clockwise angle of the mark in degrees. Default 45 for text across the page, 0 for pictures. */
  angle?: number
  /** Text size in points. Default: as big as fits the page at this angle, or small when tiled or in a corner. */
  fontSize?: number
  /** Picture width as a share of the page width, 0.05 to 1. Default 0.5, or 0.2 when tiled. */
  imageScale?: number
  color?: Rgb
  bold?: boolean
  font?: StampFont
  /** Where one mark goes. Default `center`. Ignored when `tile` is on. */
  position?: WatermarkPosition
  /** Repeat the mark over the whole page. */
  tile?: boolean
  /** Space between tiled marks as a share of the mark's size. Default 1. */
  tileGap?: number
  /** Distance from the page edge for corner positions, in points. Default 28. */
  margin?: number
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

interface Box {
  width: number
  height: number
}

/** Most marks one page may get, so a tiny mark and a big page cannot freeze the tab. */
export const MAX_TILES = 2000

/**
 * Centres of marks that repeat across a page, as displayed. The grid is turned by `angle`
 * around the page centre, so tiles line up with the mark's own slant.
 */
export function tileCenters(page: Box, mark: Box, angle: number, gap = 1): { x: number; y: number }[] {
  const stepX = mark.width * (1 + gap)
  const stepY = mark.height * (1 + gap)
  if (!(stepX > 0 && stepY > 0)) return []
  const radians = (angle * Math.PI) / 180
  const cos = Math.cos(radians)
  const sin = Math.sin(radians)
  // Walk a grid big enough to cover the page whatever the angle, then keep the tiles that touch it.
  const reach = Math.hypot(page.width, page.height) / 2 + Math.hypot(mark.width, mark.height) / 2
  const columns = Math.ceil(reach / stepX)
  const rows = Math.ceil(reach / stepY)
  if ((2 * columns + 1) * (2 * rows + 1) > MAX_TILES * 4) {
    throw new ToolError(
      'The marks are too small to repeat across this page. Make them bigger.',
      'pdf-tile-count',
    )
  }
  const reachX = (Math.abs(mark.width * cos) + Math.abs(mark.height * sin)) / 2
  const reachY = (Math.abs(mark.width * sin) + Math.abs(mark.height * cos)) / 2
  const centers: { x: number; y: number }[] = []
  for (let row = -rows; row <= rows; row++) {
    for (let column = -columns; column <= columns; column++) {
      const along = column * stepX
      const up = row * stepY
      const x = page.width / 2 + along * cos - up * sin
      const y = page.height / 2 + along * sin + up * cos
      if (x > -reachX && x < page.width + reachX && y > -reachY && y < page.height + reachY) {
        centers.push({ x, y })
      }
    }
  }
  if (centers.length > MAX_TILES) {
    throw new ToolError(
      'The marks are too small to repeat across this page. Make them bigger.',
      'pdf-tile-count',
    )
  }
  return centers
}

/** Centre of a mark of size `mark` (turned by `angle`) pinned to a spot of the page, `margin` away from the edges. */
export function anchorCenter(
  page: Box,
  mark: Box,
  angle: number,
  position: WatermarkPosition,
  margin: number,
): { x: number; y: number } {
  if (position === 'center') return { x: page.width / 2, y: page.height / 2 }
  const radians = (angle * Math.PI) / 180
  const halfWidth = (Math.abs(mark.width * Math.cos(radians)) + Math.abs(mark.height * Math.sin(radians))) / 2
  const halfHeight =
    (Math.abs(mark.width * Math.sin(radians)) + Math.abs(mark.height * Math.cos(radians))) / 2
  const [vertical, horizontal] = position.split('-') as ['top' | 'bottom', 'left' | 'center' | 'right']
  return {
    x:
      horizontal === 'left'
        ? margin + halfWidth
        : horizontal === 'right'
          ? page.width - margin - halfWidth
          : page.width / 2,
    y: vertical === 'bottom' ? margin + halfHeight : page.height - margin - halfHeight,
  }
}

const isPng = (bytes: Uint8Array) => bytes[0] === 0x89 && bytes[1] === 0x50
const isJpeg = (bytes: Uint8Array) => bytes[0] === 0xff && bytes[1] === 0xd8

/** Stamps words or a logo on each chosen page: once (centre or a corner) or repeated across the page. */
export async function addWatermark(bytes: Uint8Array, options: WatermarkOptions): Promise<Uint8Array> {
  const text = options.text?.trim() ?? ''
  const logo = options.image
  if (!text && !logo) throw new ToolError('Type the watermark text first.', 'pdf-empty-text')
  if (logo && !isPng(logo) && !isJpeg(logo)) {
    throw new ToolError('The watermark picture must be a PNG or JPG.', 'pdf-watermark-image')
  }
  const {
    opacity = 0.25,
    color = [128, 128, 128],
    bold = true,
    font: family = 'sans',
    position = 'center',
    tile = false,
    tileGap = 1,
    margin = 28,
  } = options
  const angle = options.angle ?? (logo ? 0 : 45)
  const { rgb, degrees } = await loadPdfLib()
  const doc = await loadPdf(pdfInput(bytes, options.password))
  const targets = await pagesToStamp(doc, options.pages)

  let image: Awaited<ReturnType<typeof doc.embedPng>> | undefined
  if (logo) {
    try {
      image = isPng(logo) ? await doc.embedPng(logo) : await doc.embedJpg(logo)
    } catch (error) {
      throw new ToolError('The watermark picture could not be read.', 'pdf-watermark-image', { cause: error })
    }
  }
  const font = image ? undefined : await embedStampFont(doc, family, bold)
  const unitWidth = font ? widthOrExplain(font, text, 1) : 0
  const turn = ((angle % 360) + 360) % 360

  for (const [step, index] of targets.entries()) {
    throwIfAborted(options.signal)
    const page: PDFPage = doc.getPage(index)
    const size = visualSize(page)

    // The mark's own width and height, before it is turned.
    let mark: Box
    let fontSize = 0
    if (image) {
      const width = Math.min(
        size.width * Math.min(1, Math.max(0.05, options.imageScale ?? (tile ? 0.2 : 0.5))),
        (size.height * image.width) / image.height,
      )
      mark = { width, height: (width * image.height) / image.width }
    } else {
      const acrossPage = position === 'center' && !tile
      fontSize =
        options.fontSize ??
        (acrossPage
          ? Math.max(8, Math.min(200, (fittingLength(size.width, size.height, angle) * 0.9) / unitWidth))
          : Math.max(8, Math.min(size.width, size.height) * 0.07))
      mark = {
        width: unitWidth * fontSize,
        height: (font as PDFFont).heightAtSize(fontSize, { descender: false }),
      }
    }

    const centers = tile
      ? tileCenters(size, mark, turn, tileGap)
      : [anchorCenter(size, mark, turn, position, margin)]
    const radians = (angle * Math.PI) / 180
    for (const center of centers) {
      // pdf-lib draws from the mark's bottom-left corner and turns it around that corner, so start from the centre.
      const placed = toPagePlacement(page, {
        x: center.x - (mark.width / 2) * Math.cos(radians) + (mark.height / 2) * Math.sin(radians),
        y: center.y - (mark.width / 2) * Math.sin(radians) - (mark.height / 2) * Math.cos(radians),
      })
      const rotate = degrees(angle + placed.angle)
      if (image) {
        page.drawImage(image, { x: placed.x, y: placed.y, ...mark, opacity, rotate })
      } else {
        page.drawText(text, {
          x: placed.x,
          y: placed.y,
          size: fontSize,
          font: font as PDFFont,
          opacity,
          color: rgb(color[0] / 255, color[1] / 255, color[2] / 255),
          rotate,
        })
      }
    }
    options.onProgress?.((step + 1) / targets.length)
  }
  return savePdf(doc)
}
