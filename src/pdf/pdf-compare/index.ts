/**
 * pdf-compare: pure logic for comparing two PDFs.
 *
 * Text: pages are lined up by number (page 3 against page 3) and compared word by word with jsdiff.
 * Pixels: two rendered pages are compared pixel by pixel; changed pixels are marked on an overlay.
 * The page drawing itself is browser-only and lives in `web.ts`.
 */

import { ToolError } from '../../shared/errors'
import { type RunOptions, throwIfAborted } from '../../shared/options'
import { extractPdfText } from '../pdf-text'

// ---------------------------------------------------------------------------------------------
// Text comparison
// ---------------------------------------------------------------------------------------------

export interface TextPart {
  type: 'added' | 'removed' | 'same'
  value: string
}

/**
 * `same`: identical words. `changed`: both versions have the page but the words differ.
 * `added`: the page only exists in the changed version. `removed`: only in the original.
 */
export type PageStatus = 'same' | 'changed' | 'added' | 'removed'

export interface PageComparison {
  /** One-based page number, the same in both files. */
  pageNumber: number
  status: PageStatus
  /** The page's words in order, marked as same, added or removed. */
  parts: TextPart[]
  wordsAdded: number
  wordsRemoved: number
  wordsSame: number
  /** The page has selectable text in the original / the changed version. */
  hasTextBefore: boolean
  hasTextAfter: boolean
}

export interface TextComparison {
  pageCountBefore: number
  pageCountAfter: number
  pages: PageComparison[]
  /** One-based numbers of the pages that are not `same`. This is the "only changed pages" filter. */
  changedPages: number[]
  wordsAdded: number
  wordsRemoved: number
  wordsSame: number
  /** True when no page differs. */
  identical: boolean
  /** False when neither file has any selectable text (scans), so a text diff cannot say anything. */
  hasText: boolean
}

export interface CompareTextOptions {
  ignoreCase?: boolean
}

/** Counts the words of a text. */
export const countWords = (text: string): number => {
  const trimmed = text.trim()
  return trimmed === '' ? 0 : trimmed.split(/\s+/).length
}

/** Line breaks and runs of spaces are layout, not content: compare words only. */
const squash = (text: string) => text.replace(/\s+/g, ' ').trim()

/** Compares the text of two PDFs, one string per page, page by page. */
export async function compareTexts(
  before: readonly string[],
  after: readonly string[],
  options: CompareTextOptions = {},
): Promise<TextComparison> {
  const { diffWords } = await import('diff')
  const total = Math.max(before.length, after.length)
  const pages: PageComparison[] = []

  for (let index = 0; index < total; index++) {
    const left = index < before.length ? squash(before[index] ?? '') : undefined
    const right = index < after.length ? squash(after[index] ?? '') : undefined
    const base = {
      pageNumber: index + 1,
      hasTextBefore: !!left,
      hasTextAfter: !!right,
    }

    if (left === undefined || right === undefined) {
      const text = left ?? right ?? ''
      const words = countWords(text)
      const removed = left !== undefined
      pages.push({
        ...base,
        status: removed ? 'removed' : 'added',
        parts: text ? [{ type: removed ? 'removed' : 'added', value: text }] : [],
        wordsAdded: removed ? 0 : words,
        wordsRemoved: removed ? words : 0,
        wordsSame: 0,
      })
      continue
    }

    const parts: TextPart[] = []
    let wordsAdded = 0
    let wordsRemoved = 0
    let wordsSame = 0
    for (const change of diffWords(left, right, { ignoreCase: options.ignoreCase ?? false })) {
      const words = countWords(change.value)
      // A change that is only spaces moves no words.
      const type =
        (change.added || change.removed) && words === 0
          ? 'same'
          : change.added
            ? 'added'
            : change.removed
              ? 'removed'
              : 'same'
      if (type === 'added') wordsAdded += words
      else if (type === 'removed') wordsRemoved += words
      else wordsSame += words
      const last = parts[parts.length - 1]
      if (last && last.type === type) last.value += change.value
      else parts.push({ type, value: change.value })
    }
    pages.push({
      ...base,
      status: wordsAdded + wordsRemoved === 0 ? 'same' : 'changed',
      parts,
      wordsAdded,
      wordsRemoved,
      wordsSame,
    })
  }

  const sum = (pick: (page: PageComparison) => number) => pages.reduce((all, page) => all + pick(page), 0)
  const changedPages = pages.filter((page) => page.status !== 'same').map((page) => page.pageNumber)
  return {
    pageCountBefore: before.length,
    pageCountAfter: after.length,
    pages,
    changedPages,
    wordsAdded: sum((page) => page.wordsAdded),
    wordsRemoved: sum((page) => page.wordsRemoved),
    wordsSame: sum((page) => page.wordsSame),
    identical: changedPages.length === 0,
    hasText: pages.some((page) => page.hasTextBefore || page.hasTextAfter),
  }
}

export interface ComparePdfTextOptions extends RunOptions, CompareTextOptions {
  /** Password for the original file, if it has one. */
  passwordBefore?: string
  /** Password for the changed file, if it has one. */
  passwordAfter?: string
}

const labelled = (error: unknown, which: string): never => {
  if (error instanceof ToolError)
    throw new ToolError(`${which}: ${error.message}`, error.code, { cause: error })
  throw error
}

/** Reads the text of two PDFs and compares them page by page. */
export async function comparePdfText(
  before: Uint8Array,
  after: Uint8Array,
  options: ComparePdfTextOptions = {},
): Promise<TextComparison> {
  const read = (bytes: Uint8Array, password: string | undefined, which: string, from: number) =>
    extractPdfText(bytes, {
      ...(password ? { password } : {}),
      ...(options.signal ? { signal: options.signal } : {}),
      ...(options.onProgress
        ? { onProgress: (fraction: number) => options.onProgress?.(from + fraction * 0.45) }
        : {}),
    }).catch((error) => labelled(error, which))
  const original = await read(before, options.passwordBefore, 'The original PDF', 0)
  throwIfAborted(options.signal)
  const changed = await read(after, options.passwordAfter, 'The changed PDF', 0.45)
  const result = await compareTexts(
    original.pages.map((page) => page.text),
    changed.pages.map((page) => page.text),
    options.ignoreCase === undefined ? {} : { ignoreCase: options.ignoreCase },
  )
  options.onProgress?.(1)
  return result
}

// ---------------------------------------------------------------------------------------------
// Pixel comparison
// ---------------------------------------------------------------------------------------------

/** A picture as RGBA bytes, four per pixel, row by row. */
export interface RgbaImage {
  data: Uint8ClampedArray
  width: number
  height: number
}

export interface ChangedRegion {
  x: number
  y: number
  width: number
  height: number
}

export interface PixelDiffOptions {
  /**
   * How different a pixel must be to count as changed, 0 to 255 (the biggest difference in red, green
   * or blue). Low is picky, high ignores faint changes and anti-aliasing. Default 40.
   */
  threshold?: number
  /** Size in pixels of the grid used to group nearby changes into regions. Default 16. */
  cell?: number
}

export interface PixelDiff {
  changedPixels: number
  totalPixels: number
  /** `changedPixels / totalPixels`, 0 to 1. */
  fraction: number
  /** Boxes around groups of nearby changed pixels, top to bottom. */
  regions: ChangedRegion[]
  /** RGBA: changed pixels red, everything else the original, faded. */
  overlay: Uint8ClampedArray
}

export const CHANGED_RGB = [229, 57, 53] as const
const FADE = 0.3

const assertImage = (image: RgbaImage, label: string) => {
  if (!(image.width >= 1 && image.height >= 1) || image.data.length !== image.width * image.height * 4) {
    throw new ToolError(`The ${label} picture has the wrong size.`, 'compare-image-size')
  }
}

/** Puts a picture on a white canvas of the given size, top left. Returns the same data if it already fits. */
export function letterbox(image: RgbaImage, width: number, height: number): Uint8ClampedArray {
  if (image.width === width && image.height === height) return image.data
  const out = new Uint8ClampedArray(width * height * 4).fill(255)
  const rows = Math.min(image.height, height)
  const columns = Math.min(image.width, width)
  for (let y = 0; y < rows; y++) {
    out.set(image.data.subarray(y * image.width * 4, (y * image.width + columns) * 4), y * width * 4)
  }
  return out
}

/**
 * Compares two RGBA buffers of the same size pixel by pixel.
 * Use {@link diffImages} when the two pages can differ in size.
 */
export function diffPixels(
  a: Uint8ClampedArray,
  b: Uint8ClampedArray,
  width: number,
  height: number,
  options: PixelDiffOptions = {},
): PixelDiff {
  const size = width * height * 4
  if (!(width >= 1 && height >= 1) || a.length !== size || b.length !== size) {
    throw new ToolError('The two pictures must have the same size.', 'compare-image-size')
  }
  const threshold = Math.min(255, Math.max(0, options.threshold ?? 40))
  const cell = Math.max(1, Math.floor(options.cell ?? 16))
  const columns = Math.ceil(width / cell)
  const rows = Math.ceil(height / cell)
  // Per grid cell: x min, y min, x max, y max of the changed pixels in it.
  const bounds = new Int32Array(columns * rows * 4)
  for (let index = 0; index < columns * rows; index++) {
    bounds[index * 4] = width
    bounds[index * 4 + 1] = height
    bounds[index * 4 + 2] = -1
    bounds[index * 4 + 3] = -1
  }
  const overlay = new Uint8ClampedArray(size)
  let changedPixels = 0

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const at = (y * width + x) * 4
      const red = a[at] as number
      const green = a[at + 1] as number
      const blue = a[at + 2] as number
      const delta = Math.max(
        Math.abs(red - (b[at] as number)),
        Math.abs(green - (b[at + 1] as number)),
        Math.abs(blue - (b[at + 2] as number)),
        Math.abs((a[at + 3] as number) - (b[at + 3] as number)),
      )
      if (delta > threshold) {
        changedPixels++
        overlay[at] = CHANGED_RGB[0]
        overlay[at + 1] = CHANGED_RGB[1]
        overlay[at + 2] = CHANGED_RGB[2]
        overlay[at + 3] = 255
        const slot = (Math.floor(y / cell) * columns + Math.floor(x / cell)) * 4
        if (x < (bounds[slot] as number)) bounds[slot] = x
        if (y < (bounds[slot + 1] as number)) bounds[slot + 1] = y
        if (x > (bounds[slot + 2] as number)) bounds[slot + 2] = x
        if (y > (bounds[slot + 3] as number)) bounds[slot + 3] = y
      } else {
        const luma = 0.299 * red + 0.587 * green + 0.114 * blue
        const faded = 255 - (255 - luma) * FADE
        overlay[at] = overlay[at + 1] = overlay[at + 2] = faded
        overlay[at + 3] = 255
      }
    }
  }

  return {
    changedPixels,
    totalPixels: width * height,
    fraction: changedPixels / (width * height),
    regions: groupRegions(bounds, columns, rows),
    overlay,
  }
}

/** Joins touching grid cells (corners count) into regions, each with the exact box of its pixels. */
function groupRegions(bounds: Int32Array, columns: number, rows: number): ChangedRegion[] {
  const hasChange = (cellIndex: number) => (bounds[cellIndex * 4 + 2] as number) >= 0
  const seen = new Uint8Array(columns * rows)
  const regions: ChangedRegion[] = []
  for (let start = 0; start < columns * rows; start++) {
    if (seen[start] || !hasChange(start)) continue
    let [x0, y0, x1, y1] = [Infinity, Infinity, -1, -1]
    const stack = [start]
    seen[start] = 1
    while (stack.length) {
      const current = stack.pop() as number
      x0 = Math.min(x0, bounds[current * 4] as number)
      y0 = Math.min(y0, bounds[current * 4 + 1] as number)
      x1 = Math.max(x1, bounds[current * 4 + 2] as number)
      y1 = Math.max(y1, bounds[current * 4 + 3] as number)
      const cx = current % columns
      const cy = Math.floor(current / columns)
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = cx + dx
          const ny = cy + dy
          if (nx < 0 || ny < 0 || nx >= columns || ny >= rows) continue
          const next = ny * columns + nx
          if (!seen[next] && hasChange(next)) {
            seen[next] = 1
            stack.push(next)
          }
        }
      }
    }
    regions.push({ x: x0, y: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
  }
  return regions.sort((first, second) => first.y - second.y || first.x - second.x)
}

export interface ImageDiff extends PixelDiff {
  width: number
  height: number
  /** Both pictures on the shared canvas, so they line up. */
  before: Uint8ClampedArray
  after: Uint8ClampedArray
}

/** Compares two pages that may differ in size: both go top left on a white canvas big enough for either. */
export function diffImages(before: RgbaImage, after: RgbaImage, options: PixelDiffOptions = {}): ImageDiff {
  assertImage(before, 'original')
  assertImage(after, 'changed')
  const width = Math.max(before.width, after.width)
  const height = Math.max(before.height, after.height)
  const left = letterbox(before, width, height)
  const right = letterbox(after, width, height)
  return { ...diffPixels(left, right, width, height, options), width, height, before: left, after: right }
}
