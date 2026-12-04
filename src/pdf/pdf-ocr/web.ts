/**
 * pdf-ocr in the browser: draws PDF pages with pdf.js so they can be read. Needs `OffscreenCanvas`, so it runs on a
 * page or in a Web Worker (use `worker.ts` to keep the page smooth). No work happens on import.
 */

import { planRender } from '@kitdino/tools/pdf/pdf-images'
import { pdfInput } from '@kitdino/tools/pdf/shared/load'
import { openPdfjs } from '@kitdino/tools/pdf/shared/pdfjs'
import { ToolError } from '@kitdino/tools/shared/errors'
import { MAX_OCR_PIXELS, type PageSource } from './index'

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

export interface OpenedPageSource extends PageSource {
  close: () => Promise<void>
}

/** Opens a PDF so its pages can be inspected and drawn. Close it when done. */
export async function openPageSource(bytes: Uint8Array, password?: string): Promise<OpenedPageSource> {
  if (typeof OffscreenCanvas === 'undefined') {
    throw new ToolError('This browser cannot draw PDF pages. Update it and try again.', 'pdf-no-canvas')
  }
  const { doc, close } = await openPdfjs(pdfInput(bytes, password), { CanvasFactory: OffscreenCanvasFactory })
  return {
    pageCount: doc.numPages,
    close,

    async inspect(pageNumber) {
      const page = await doc.getPage(pageNumber)
      const content = await page.getTextContent()
      page.cleanup()
      return { text: content.items.map((item) => ('str' in item ? item.str : '')).join(' ') }
    },

    async render(pageNumber, dpi) {
      const page = await doc.getPage(pageNumber)
      const base = page.getViewport({ scale: 1 })
      const plan = planRender(base.width, base.height, dpi, MAX_OCR_PIXELS)
      const canvas = new OffscreenCanvas(plan.width, plan.height)
      await page.render({
        canvas: canvas as unknown as HTMLCanvasElement,
        viewport: page.getViewport({ scale: plan.scale }),
        background: 'rgb(255,255,255)',
      }).promise
      page.cleanup()
      return canvas.convertToBlob({ type: 'image/jpeg', quality: 0.92 })
    },
  }
}
