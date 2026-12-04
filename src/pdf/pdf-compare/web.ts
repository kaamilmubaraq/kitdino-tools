import { ToolError } from '../../shared/errors'
import { planRender } from '../pdf-images'
import { pdfInput } from '../shared/load'
import { type OpenedPdf, openPdfjs } from '../shared/pdfjs'
import { type ChangedRegion, diffImages, letterbox, type RgbaImage } from './index'

/** Browser-only code: draws pages with pdf.js and compares them. Works in a Web Worker (OffscreenCanvas). */

/** A canvas that does not need `document`, so pdf.js can draw inside a Web Worker. */
class OffscreenCanvasFactory {
  create(width: number, height: number) {
    const canvas = new OffscreenCanvas(width, height)
    return { canvas, context: canvas.getContext('2d') }
  }
  getNoAlphaContext(canvas: OffscreenCanvas) {
    return canvas.getContext('2d', { alpha: false })
  }
  reset(surface: { canvas: OffscreenCanvas }, width: number, height: number) {
    surface.canvas.width = width
    surface.canvas.height = height
  }
  destroy(surface: { canvas: OffscreenCanvas | null; context: unknown }) {
    if (surface.canvas) surface.canvas.width = surface.canvas.height = 0
    surface.canvas = null
    surface.context = null
  }
}

export interface OpenComparisonOptions {
  passwordBefore?: string
  passwordAfter?: string
  /** Resolution of the pages shown. Default 110. */
  dpi?: number
  /** Largest picture to draw per page, in pixels. Default 12 million. */
  maxPixels?: number
}

/** The two pages, drawn on one shared canvas so they line up. */
export interface RenderedPair {
  pageNumber: number
  width: number
  height: number
  /** PNG of the original page; a white sheet when the original has no such page. */
  before: Blob
  after: Blob
  /** True when that file has no page with this number. */
  missingBefore: boolean
  missingAfter: boolean
}

export interface PageDiffResult {
  pageNumber: number
  /** PNG: changed pixels red on a faded copy of the page. */
  overlay: Blob
  changedPixels: number
  /** 0 to 1. */
  fraction: number
  regions: ChangedRegion[]
}

export interface ScanEntry {
  pageNumber: number
  /** 0 to 1; 1 for a page that exists in only one file. */
  fraction: number
}

export interface ComparisonSession {
  pageCountBefore: number
  pageCountAfter: number
  renderPair: (pageNumber: number) => Promise<RenderedPair>
  /** Compares one page. Changing only `threshold` is quick: the drawn pages are kept. */
  diffPage: (pageNumber: number, threshold: number) => Promise<PageDiffResult>
  /** Finds out which pages differ, drawing small copies of every page. */
  scanPages: (threshold: number, onProgress?: (fraction: number) => void) => Promise<ScanEntry[]>
  close: () => Promise<void>
}

async function open(bytes: Uint8Array, password: string | undefined, which: string): Promise<OpenedPdf> {
  try {
    return await openPdfjs(pdfInput(bytes, password), { CanvasFactory: OffscreenCanvasFactory })
  } catch (error) {
    if (error instanceof ToolError) {
      throw new ToolError(`${which}: ${error.message}`, error.code, { cause: error })
    }
    throw error
  }
}

async function drawPage(
  opened: OpenedPdf,
  pageNumber: number,
  dpi: number,
  maxPixels: number,
): Promise<RgbaImage | undefined> {
  if (pageNumber < 1 || pageNumber > opened.doc.numPages) return undefined
  const page = await opened.doc.getPage(pageNumber)
  const base = page.getViewport({ scale: 1 })
  const plan = planRender(base.width, base.height, dpi, maxPixels)
  const canvas = new OffscreenCanvas(plan.width, plan.height)
  await page.render({
    canvas: canvas as unknown as HTMLCanvasElement,
    viewport: page.getViewport({ scale: plan.scale }),
    background: 'rgb(255,255,255)',
  }).promise
  const context = canvas.getContext('2d')
  if (!context) throw new ToolError('This browser cannot draw PDF pages.', 'pdf-no-canvas')
  const { data, width, height } = context.getImageData(0, 0, plan.width, plan.height)
  page.cleanup()
  return { data, width, height }
}

const white = (width: number, height: number): RgbaImage => ({
  data: new Uint8ClampedArray(width * height * 4).fill(255),
  width,
  height,
})

async function encodePng(data: Uint8ClampedArray, width: number, height: number): Promise<Blob> {
  const canvas = new OffscreenCanvas(width, height)
  const context = canvas.getContext('2d')
  if (!context) throw new ToolError('This browser cannot draw pictures.', 'pdf-no-canvas')
  context.putImageData(new ImageData(data as Uint8ClampedArray<ArrayBuffer>, width, height), 0, 0)
  return canvas.convertToBlob({ type: 'image/png' })
}

/** Opens both files and keeps them open, so moving between pages is quick. Call `close` when done. */
export async function openComparison(
  before: Uint8Array,
  after: Uint8Array,
  options: OpenComparisonOptions = {},
): Promise<ComparisonSession> {
  if (typeof OffscreenCanvas === 'undefined') {
    throw new ToolError('This browser cannot draw PDF pages. Update it and try again.', 'pdf-no-canvas')
  }
  const { dpi = 110, maxPixels = 12_000_000 } = options
  const left = await open(before, options.passwordBefore, 'The original PDF')
  let right: OpenedPdf
  try {
    right = await open(after, options.passwordAfter, 'The changed PDF')
  } catch (error) {
    await left.close()
    throw error
  }

  // The last page drawn, so a sensitivity change does not draw it again.
  let drawn: { pageNumber: number; before: RgbaImage | undefined; after: RgbaImage | undefined } | undefined
  const draw = async (pageNumber: number) => {
    let entry = drawn
    if (entry?.pageNumber !== pageNumber) {
      entry = {
        pageNumber,
        before: await drawPage(left, pageNumber, dpi, maxPixels),
        after: await drawPage(right, pageNumber, dpi, maxPixels),
      }
      drawn = entry
    }
    const { before: one, after: two } = entry
    if (!one || !two) {
      const other = (one ?? two) as RgbaImage | undefined
      if (!other) throw new ToolError(`Neither PDF has a page ${pageNumber}.`, 'pdf-page-range')
      return {
        before: one ?? white(other.width, other.height),
        after: two ?? white(other.width, other.height),
        missingBefore: !one,
        missingAfter: !two,
      }
    }
    return { before: one, after: two, missingBefore: false, missingAfter: false }
  }

  return {
    pageCountBefore: left.doc.numPages,
    pageCountAfter: right.doc.numPages,
    async renderPair(pageNumber) {
      const pair = await draw(pageNumber)
      const width = Math.max(pair.before.width, pair.after.width)
      const height = Math.max(pair.before.height, pair.after.height)
      return {
        pageNumber,
        width,
        height,
        before: await encodePng(letterbox(pair.before, width, height), width, height),
        after: await encodePng(letterbox(pair.after, width, height), width, height),
        missingBefore: pair.missingBefore,
        missingAfter: pair.missingAfter,
      }
    },
    async diffPage(pageNumber, threshold) {
      const pair = await draw(pageNumber)
      const diff = diffImages(pair.before, pair.after, { threshold })
      return {
        pageNumber,
        overlay: await encodePng(diff.overlay, diff.width, diff.height),
        changedPixels: diff.changedPixels,
        fraction: diff.fraction,
        regions: diff.regions,
      }
    },
    async scanPages(threshold, onProgress) {
      const total = Math.max(left.doc.numPages, right.doc.numPages)
      const found: ScanEntry[] = []
      for (let pageNumber = 1; pageNumber <= total; pageNumber++) {
        const one = await drawPage(left, pageNumber, 40, 2_000_000)
        const two = await drawPage(right, pageNumber, 40, 2_000_000)
        found.push({
          pageNumber,
          fraction: one && two ? diffImages(one, two, { threshold }).fraction : 1,
        })
        onProgress?.(pageNumber / total)
      }
      return found
    },
    async close() {
      drawn = undefined
      await Promise.all([left.close(), right.close()])
    },
  }
}
