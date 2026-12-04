import { ToolError } from '../../shared/errors'
import { type RunOptions, throwIfAborted } from '../../shared/options'
import { pdfInput } from '../shared/load'
import { openPdfjs } from '../shared/pdfjs'
import { parsePageRanges } from '../shared/ranges'
import { planRender, type RenderedPage } from './index'

/** Browser-only code: canvas drawing. Works in a Web Worker (OffscreenCanvas) and on the main thread. */

export interface RenderOptions extends RunOptions {
  /** Password that opens the file, if it has one. */
  password?: string
  /** One-based page numbers to render. Default: every page. */
  pageNumbers?: readonly number[]
  /** Pages to render as text, like `"1-3, odd"`. Used when `pageNumbers` is not given. */
  pages?: string
  format?: 'png' | 'jpeg' | 'webp'
  /** Resolution. 72 is the PDF's own size, 150 is good for screens, 300 for print. Default 150. */
  dpi?: number
  /** JPEG and WebP quality from 0 to 1. Default 0.92. */
  quality?: number
  /** Called with each page as soon as it is drawn, so a screen can show pictures while the rest render. */
  onPage?: (page: RenderedPage) => void
  /** Largest picture to make, in pixels; bigger pages are scaled down. Default 40 million. */
  maxPixels?: number
}

const MIME = { png: 'image/png', jpeg: 'image/jpeg', webp: 'image/webp' } as const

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

/** Turns pages of a PDF into PNG, JPEG or WebP pictures. */
export async function renderPdfPages(
  bytes: Uint8Array,
  options: RenderOptions = {},
): Promise<RenderedPage[]> {
  const { format = 'png', dpi = 150, quality = 0.92, maxPixels = 40_000_000 } = options
  if (typeof OffscreenCanvas === 'undefined') {
    throw new ToolError('This browser cannot draw PDF pages. Update it and try again.', 'pdf-no-canvas')
  }
  const { doc, close } = await openPdfjs(pdfInput(bytes, options.password), {
    CanvasFactory: OffscreenCanvasFactory,
  })
  try {
    const numbers =
      options.pageNumbers ??
      (options.pages?.trim()
        ? parsePageRanges(options.pages, doc.numPages).map((index) => index + 1)
        : Array.from({ length: doc.numPages }, (_, index) => index + 1))
    const rendered: RenderedPage[] = []
    for (const [position, pageNumber] of numbers.entries()) {
      throwIfAborted(options.signal)
      const page = await doc.getPage(pageNumber)
      const base = page.getViewport({ scale: 1 })
      const plan = planRender(base.width, base.height, dpi, maxPixels)
      const canvas = new OffscreenCanvas(plan.width, plan.height)
      await page.render({
        canvas: canvas as unknown as HTMLCanvasElement,
        viewport: page.getViewport({ scale: plan.scale }),
        background: 'rgb(255,255,255)',
      }).promise
      const blob = await canvas.convertToBlob({ type: MIME[format], quality })
      const picture = { pageNumber, width: plan.width, height: plan.height, mimeType: MIME[format], blob }
      rendered.push(picture)
      options.onPage?.(picture)
      page.cleanup()
      options.onProgress?.((position + 1) / numbers.length)
    }
    return rendered
  } finally {
    await close()
  }
}

/**
 * Returns JPG or PNG bytes for any picture the browser can open (WebP, AVIF, GIF, ...).
 * JPG and PNG files pass through untouched.
 */
export async function toSupportedImage(file: Blob): Promise<Uint8Array> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8
  const isPng = bytes[0] === 0x89 && bytes[1] === 0x50
  if (isJpeg || isPng) return bytes
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch (error) {
    throw new ToolError('This picture could not be opened. Try a JPG or PNG.', 'pdf-image-format', {
      cause: error,
    })
  }
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0)
  bitmap.close()
  return new Uint8Array(await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer())
}
