/**
 * document-scanner: the pure parts. Corner maths (ordering, validity, output size), the black-and-white "scan"
 * and grey filters, page list changes (move, remove, rotate) and where a picture goes on a PDF page.
 *
 * Everything here works on plain numbers and pixel arrays, so it runs (and is tested) without a browser.
 * The browser parts are in `web.ts` (edge detection and flattening with OpenCV, PDF export) and `worker.ts`
 * (the same off the main thread).
 */

import { ToolError } from '@kitdino/tools/shared/errors'

/* ---------------------------------------------------------------------------------------------
 * Corners
 * ------------------------------------------------------------------------------------------- */

export interface Point {
  x: number
  y: number
}

/** The four corners of a page in a photo, named by where they sit on the page once it is upright. */
export interface Corners {
  tl: Point
  tr: Point
  br: Point
  bl: Point
}

const CORNER_KEYS = ['tl', 'tr', 'br', 'bl'] as const
export type CornerKey = (typeof CORNER_KEYS)[number]
export const CORNER_NAMES: readonly CornerKey[] = CORNER_KEYS

/**
 * Names four points as top left, top right, bottom right, bottom left. The top left has the smallest x + y and the
 * bottom right the largest; the top right has the largest x - y and the bottom left the smallest. That holds for
 * any page turned up to about 45 degrees. Needs exactly four points.
 */
export const orderCorners = (points: readonly Point[]): Corners => {
  if (points.length !== 4) throw new ToolError('A page needs exactly four corners.', 'scan-corners')
  const by = (score: (point: Point) => number, pick: 'min' | 'max'): Point => {
    let best = points[0] as Point
    for (const point of points) {
      if (pick === 'min' ? score(point) < score(best) : score(point) > score(best)) best = point
    }
    return best
  }
  return {
    tl: by((p) => p.x + p.y, 'min'),
    br: by((p) => p.x + p.y, 'max'),
    tr: by((p) => p.x - p.y, 'max'),
    bl: by((p) => p.x - p.y, 'min'),
  }
}

export const cornerList = (corners: Corners): Point[] => CORNER_KEYS.map((key) => corners[key])

/** Area of the four-sided shape, by the shoelace formula. */
export const quadArea = (corners: Corners): number => {
  const points = cornerList(corners)
  let sum = 0
  for (const [i, a] of points.entries()) {
    const b = points[(i + 1) % 4] as Point
    sum += a.x * b.y - b.x * a.y
  }
  return Math.abs(sum) / 2
}

/** True when the corners make a convex shape with no twist (every turn goes the same way). */
export const isConvexQuad = (corners: Corners): boolean => {
  const points = cornerList(corners)
  let sign = 0
  for (const [i, a] of points.entries()) {
    const b = points[(i + 1) % 4] as Point
    const c = points[(i + 2) % 4] as Point
    const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x)
    if (cross === 0) continue
    if (sign === 0) sign = Math.sign(cross)
    else if (Math.sign(cross) !== sign) return false
  }
  return sign !== 0
}

/** The whole picture, inset a little so the handles are easy to grab. Coordinates are 0 to 1. */
export const defaultCorners = (inset = 0.04): Corners => ({
  tl: { x: inset, y: inset },
  tr: { x: 1 - inset, y: inset },
  br: { x: 1 - inset, y: 1 - inset },
  bl: { x: inset, y: 1 - inset },
})

/** The corners of the whole picture, so nothing is cropped or bent. */
export const wholePicture = (): Corners => defaultCorners(0)

export const clamp01 = (value: number): number => Math.min(1, Math.max(0, value))

/** Keeps every corner inside the picture (0 to 1). */
export const clampCorners = (corners: Corners): Corners => ({
  tl: { x: clamp01(corners.tl.x), y: clamp01(corners.tl.y) },
  tr: { x: clamp01(corners.tr.x), y: clamp01(corners.tr.y) },
  br: { x: clamp01(corners.br.x), y: clamp01(corners.br.y) },
  bl: { x: clamp01(corners.bl.x), y: clamp01(corners.bl.y) },
})

/** Moves one corner, keeping it inside the picture. */
export const moveCorner = (corners: Corners, key: CornerKey, to: Point): Corners => ({
  ...corners,
  [key]: { x: clamp01(to.x), y: clamp01(to.y) },
})

/** Corners from 0-to-1 coordinates to pixels. */
export const toPixels = (corners: Corners, width: number, height: number): Corners => ({
  tl: { x: corners.tl.x * width, y: corners.tl.y * height },
  tr: { x: corners.tr.x * width, y: corners.tr.y * height },
  br: { x: corners.br.x * width, y: corners.br.y * height },
  bl: { x: corners.bl.x * width, y: corners.bl.y * height },
})

const distance = (a: Point, b: Point): number => Math.hypot(a.x - b.x, a.y - b.y)

/**
 * How big the flattened page should be, in pixels: the average of the two opposite sides, so the page keeps
 * its proportions, scaled down so the longest side is at most `maxSide`. Never scaled up beyond the photo itself.
 */
export const outputSize = (pixels: Corners, maxSide: number): { width: number; height: number } => {
  const width = (distance(pixels.tl, pixels.tr) + distance(pixels.bl, pixels.br)) / 2
  const height = (distance(pixels.tl, pixels.bl) + distance(pixels.tr, pixels.br)) / 2
  const scale = Math.min(1, maxSide / Math.max(width, height, 1))
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) }
}

/** A detected page is believable when it is a proper four-sided shape that covers a fair part of the photo. */
export const MIN_PAGE_AREA = 0.15

export const isBelievablePage = (corners: Corners): boolean =>
  isConvexQuad(corners) && quadArea(corners) >= MIN_PAGE_AREA

/* ---------------------------------------------------------------------------------------------
 * Filters
 * ------------------------------------------------------------------------------------------- */

export type FilterId = 'original' | 'grey' | 'scan'
export const FILTER_IDS: readonly FilterId[] = ['original', 'grey', 'scan']

export const isFilterId = (value: unknown): value is FilterId =>
  typeof value === 'string' && (FILTER_IDS as readonly string[]).includes(value)

const luma = (r: number, g: number, b: number): number => 0.299 * r + 0.587 * g + 0.114 * b

/** Replaces colour with grey, in place. `pixels` is RGBA. */
export const toGrey = (pixels: Uint8ClampedArray): void => {
  for (let i = 0; i < pixels.length; i += 4) {
    const grey = luma(pixels[i] ?? 0, pixels[i + 1] ?? 0, pixels[i + 2] ?? 0)
    pixels[i] = pixels[i + 1] = pixels[i + 2] = grey
  }
}

/**
 * Black ink on white paper, in place. Each pixel is compared with the average of the area around it (Bradley and
 * Roth's adaptive threshold, read from an integral image), so a shadow across the page does not turn it black.
 * `sensitivity` is how much darker than its surroundings a pixel must be to count as ink.
 */
export const toScan = (
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  sensitivity = 0.12,
): void => {
  if (width === 0 || height === 0) return
  const stride = width + 1
  const integral = new Float64Array(stride * (height + 1))
  const grey = new Float32Array(width * height)
  for (let y = 0; y < height; y++) {
    let row = 0
    for (let x = 0; x < width; x++) {
      const at = (y * width + x) * 4
      const value = luma(pixels[at] ?? 0, pixels[at + 1] ?? 0, pixels[at + 2] ?? 0)
      grey[y * width + x] = value
      row += value
      integral[(y + 1) * stride + x + 1] = (integral[y * stride + x + 1] ?? 0) + row
    }
  }
  const half = Math.max(7, Math.round(Math.min(width, height) / 16))
  for (let y = 0; y < height; y++) {
    const y0 = Math.max(0, y - half)
    const y1 = Math.min(height, y + half + 1)
    for (let x = 0; x < width; x++) {
      const x0 = Math.max(0, x - half)
      const x1 = Math.min(width, x + half + 1)
      const sum =
        (integral[y1 * stride + x1] ?? 0) -
        (integral[y0 * stride + x1] ?? 0) -
        (integral[y1 * stride + x0] ?? 0) +
        (integral[y0 * stride + x0] ?? 0)
      const mean = sum / ((x1 - x0) * (y1 - y0))
      const ink = (grey[y * width + x] ?? 255) < mean * (1 - sensitivity)
      const at = (y * width + x) * 4
      pixels[at] = pixels[at + 1] = pixels[at + 2] = ink ? 0 : 255
    }
  }
}

/** Applies a filter to RGBA pixels, in place. "Original" leaves them alone. */
export const applyFilter = (
  filter: FilterId,
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
): void => {
  if (filter === 'grey') toGrey(pixels)
  else if (filter === 'scan') toScan(pixels, width, height)
}

/* ---------------------------------------------------------------------------------------------
 * Rotation
 * ------------------------------------------------------------------------------------------- */

export type Rotation = 0 | 90 | 180 | 270

/** A quarter turn clockwise (`1`) or anticlockwise (`-1`), or any number of them, kept to 0, 90, 180, 270. */
export const rotateBy = (rotation: Rotation, quarterTurns: number): Rotation =>
  (((((rotation / 90 + quarterTurns) % 4) + 4) % 4) * 90) as Rotation

/* ---------------------------------------------------------------------------------------------
 * Page list
 * ------------------------------------------------------------------------------------------- */

/** Moves the item at `from` to position `to` (both kept inside the list). A new list; the old one is untouched. */
export const movePage = <T>(pages: readonly T[], from: number, to: number): T[] => {
  if (from < 0 || from >= pages.length) return [...pages]
  const target = Math.min(pages.length - 1, Math.max(0, to))
  const next = [...pages]
  const [item] = next.splice(from, 1)
  next.splice(target, 0, item as T)
  return next
}

/** Removes the item at `index`. A list with a bad index comes back unchanged. */
export const removePage = <T>(pages: readonly T[], index: number): T[] =>
  index < 0 || index >= pages.length ? [...pages] : pages.filter((_, i) => i !== index)

/** Where the selection goes after a page is removed: the page now in its place, or the last one, or nothing. */
export const selectionAfterRemove = (removedIndex: number, remaining: number): number | undefined =>
  remaining === 0 ? undefined : Math.min(removedIndex, remaining - 1)

/* ---------------------------------------------------------------------------------------------
 * Export
 * ------------------------------------------------------------------------------------------- */

export type PageSize = 'fit' | 'a4' | 'letter'
export const PAGE_SIZES: readonly PageSize[] = ['fit', 'a4', 'letter']

const POINTS: Record<Exclude<PageSize, 'fit'>, { width: number; height: number }> = {
  a4: { width: 595.28, height: 841.89 },
  letter: { width: 612, height: 792 },
}

/** `fit` pages are as big as an A4 sheet's long side: scans keep their own proportions. */
const FIT_LONG_SIDE = 841.89
const SHEET_MARGIN = 18

export interface PdfPlacement {
  pageWidth: number
  pageHeight: number
  /** Where the picture goes, from the bottom left corner of the page, in PDF points. */
  x: number
  y: number
  width: number
  height: number
}

/** Page size and picture position for one scan. A4 and Letter turn sideways for wide pictures. */
export const planPdfPage = (imageWidth: number, imageHeight: number, size: PageSize): PdfPlacement => {
  if (!(imageWidth > 0 && imageHeight > 0)) {
    throw new ToolError('One of the pages is empty.', 'scan-empty-page')
  }
  if (size === 'fit') {
    const scale = FIT_LONG_SIDE / Math.max(imageWidth, imageHeight)
    const width = imageWidth * scale
    const height = imageHeight * scale
    return { pageWidth: width, pageHeight: height, x: 0, y: 0, width, height }
  }
  const sheet = POINTS[size]
  const wide = imageWidth > imageHeight
  const pageWidth = wide ? sheet.height : sheet.width
  const pageHeight = wide ? sheet.width : sheet.height
  const scale = Math.min(
    (pageWidth - 2 * SHEET_MARGIN) / imageWidth,
    (pageHeight - 2 * SHEET_MARGIN) / imageHeight,
  )
  const width = imageWidth * scale
  const height = imageHeight * scale
  return { pageWidth, pageHeight, x: (pageWidth - width) / 2, y: (pageHeight - height) / 2, width, height }
}

/** `scan-2026-12-04-page-03.jpg`: the date, and the page number padded to the page count. */
export const pageFileName = (date: Date, page: number, total: number, extension: 'jpg' | 'pdf'): string => {
  const day = date.toISOString().slice(0, 10)
  if (extension === 'pdf') return `scan-${day}.pdf`
  return `scan-${day}-page-${String(page).padStart(Math.max(2, String(total).length), '0')}.${extension}`
}

/** JPEG quality for previews and for the saved pages. */
export const PREVIEW_SIDE = 900
export const EXPORT_SIDE = 2400
export const MAX_SOURCE_SIDE = 3200
