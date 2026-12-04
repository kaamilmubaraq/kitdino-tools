import { loadPdfjs } from '@kitdino/tools/pdf/shared/pdfjs'
import type { PDFPageProxy } from 'pdfjs-dist'
import type { FontFamily, ImagePiece, TextPiece } from './layout'
import { encodePng, expandBitmap } from './png'

/** What pdf.js hands over for a picture painted on a page. */
interface RawImage {
  width: number
  height: number
  data?: Uint8Array | Uint8ClampedArray
  /** 1 = 1 bit grey, 2 = RGB, 3 = RGBA. */
  kind?: number
  bitmap?: ImageBitmap
}

export interface PageContent {
  width: number
  height: number
  pieces: TextPiece[]
  images: ImagePiece[]
  /** Pictures on the page we could not turn into a PNG. */
  imagesSkipped: number
}

const MAX_IMAGE_PIXELS = 24_000_000
/** Pictures smaller than this (in points) are icons and rules, not content. */
const MIN_IMAGE_POINTS = 24

/** What pdf.js knows about a loaded font. The name is only there once the font file is loaded. */
interface LoadedFont {
  name?: string
  bold?: boolean
  italic?: boolean
  fallbackName?: string
}

function describeFont(font: LoadedFont | undefined): { bold: boolean; italic: boolean; family: FontFamily } {
  const text = font?.name ?? ''
  const mono = /mono|courier|consolas|typewriter/i.test(text) || font?.fallbackName === 'monospace'
  const serif =
    (!/sans/i.test(text) && /times|serif|georgia|garamond|palatino|minion|cambria|book|roman/i.test(text)) ||
    font?.fallbackName === 'serif'
  return {
    bold: font?.bold === true || /bold|black|heavy|semibold|demi/i.test(text),
    italic: font?.italic === true || /italic|oblique/i.test(text),
    family: mono ? 'mono' : serif ? 'serif' : 'sans',
  }
}

/** Looks up the font behind pdf.js's internal font id (after the operator list has loaded it). */
function loadedFont(page: PDFPageProxy, id: string): LoadedFont | undefined {
  try {
    return page.commonObjs.has(id) ? (page.commonObjs.get(id) as LoadedFont | undefined) : undefined
  } catch {
    return undefined
  }
}

async function toPng(raw: RawImage): Promise<Uint8Array | undefined> {
  const { width, height } = raw
  if (!(width > 0 && height > 0) || width * height > MAX_IMAGE_PIXELS) return undefined
  if (raw.data && raw.kind === 3 && raw.data.length >= width * height * 4) {
    return encodePng(width, height, 4, raw.data)
  }
  if (raw.data && raw.kind === 2 && raw.data.length >= width * height * 3) {
    return encodePng(width, height, 3, raw.data)
  }
  if (raw.data && raw.kind === 1) {
    return encodePng(width, height, 1, expandBitmap(width, height, raw.data))
  }
  // Newer pdf.js versions hand over decoded JPEGs as bitmaps; a canvas can turn those into PNG.
  if (raw.bitmap && typeof OffscreenCanvas !== 'undefined') {
    const canvas = new OffscreenCanvas(raw.bitmap.width, raw.bitmap.height)
    canvas.getContext('2d')?.drawImage(raw.bitmap, 0, 0)
    const blob = await canvas.convertToBlob({ type: 'image/png' })
    return new Uint8Array(await blob.arrayBuffer())
  }
  return undefined
}

/** Waits for pdf.js to finish decoding a picture the page refers to. */
const loadObject = (page: PDFPageProxy, name: string): Promise<RawImage | undefined> =>
  new Promise((resolve) => {
    const store = name.startsWith('g_') ? page.commonObjs : page.objs
    const timer = setTimeout(() => resolve(undefined), 4000)
    try {
      store.get(name, (value: unknown) => {
        clearTimeout(timer)
        resolve(value as RawImage | undefined)
      })
    } catch {
      clearTimeout(timer)
      resolve(undefined)
    }
  })

/** Reads the text and (optionally) the pictures of one page. */
export async function readPage(page: PDFPageProxy, withImages: boolean): Promise<PageContent> {
  const pdfjs = await loadPdfjs()
  const [x0 = 0, y0 = 0, x1 = 0, y1 = 0] = page.view
  const width = x1 - x0
  const height = y1 - y0

  const content = await page.getTextContent()
  // The operator list also makes pdf.js load the page's fonts, which gives us their real names.
  let operators: Awaited<ReturnType<PDFPageProxy['getOperatorList']>> | undefined
  try {
    operators = await page.getOperatorList()
  } catch {
    operators = undefined
  }

  const fonts = new Map<string, ReturnType<typeof describeFont>>()
  const pieces: TextPiece[] = []
  for (const item of content.items) {
    if (!('str' in item) || item.str === '') continue
    const [a, b, , d, e, f] = item.transform as number[]
    const size = Math.hypot(a ?? 0, b ?? 0) || Math.abs(d ?? 0)
    // Rotated text (stamps, side labels) would scramble the reading order, so it is left out.
    if (size < 1 || Math.abs(b ?? 0) > 0.2 * size) continue
    let look = fonts.get(item.fontName)
    if (!look) {
      look = describeFont(loadedFont(page, item.fontName))
      fonts.set(item.fontName, look)
    }
    pieces.push({
      text: item.str,
      x: (e ?? 0) - x0,
      y: (f ?? 0) - y0,
      width: item.width,
      size,
      ...look,
    })
  }

  const images: ImagePiece[] = []
  let imagesSkipped = 0
  if (withImages && operators) {
    const { OPS } = pdfjs
    const stack: number[][] = []
    let matrix = [1, 0, 0, 1, 0, 0]
    const multiply = (m: number[], n: number[]) => [
      m[0]! * n[0]! + m[1]! * n[2]!,
      m[0]! * n[1]! + m[1]! * n[3]!,
      m[2]! * n[0]! + m[3]! * n[2]!,
      m[2]! * n[1]! + m[3]! * n[3]!,
      m[4]! * n[0]! + m[5]! * n[2]! + n[4]!,
      m[4]! * n[1]! + m[5]! * n[3]! + n[5]!,
    ]
    for (const [index, op] of operators.fnArray.entries()) {
      const args = operators.argsArray[index] as unknown[] | null
      if (op === OPS.save) stack.push(matrix)
      else if (op === OPS.restore) matrix = stack.pop() ?? [1, 0, 0, 1, 0, 0]
      else if (op === OPS.transform && Array.isArray(args)) matrix = multiply(args as number[], matrix)
      else if ((op === OPS.paintImageXObject || op === OPS.paintInlineImageXObject) && Array.isArray(args)) {
        const [a, b, c, d, e, f] = matrix as [number, number, number, number, number, number]
        const drawnWidth = Math.hypot(a, b)
        const drawnHeight = Math.hypot(c, d)
        if (drawnWidth < MIN_IMAGE_POINTS || drawnHeight < MIN_IMAGE_POINTS) continue
        // Pictures drawn turned or sheared are left out rather than shown wrongly.
        if (Math.abs(b) > 0.05 * drawnWidth || Math.abs(c) > 0.05 * drawnHeight) {
          imagesSkipped++
          continue
        }
        const raw =
          op === OPS.paintInlineImageXObject
            ? (args[0] as RawImage | undefined)
            : await loadObject(page, String(args[0]))
        const png = raw ? await toPng(raw).catch(() => undefined) : undefined
        if (!raw || !png) {
          imagesSkipped++
          continue
        }
        images.push({
          png,
          x: e - x0,
          // A negative height means the picture is drawn upside down in the PDF's own space.
          y: (d < 0 ? f + d : f) - y0,
          width: drawnWidth,
          height: drawnHeight,
          pixelWidth: raw.width,
          pixelHeight: raw.height,
        })
      }
    }
  }

  return { width, height, pieces, images, imagesSkipped }
}
