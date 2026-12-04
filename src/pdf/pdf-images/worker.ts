import { expose } from 'comlink'
import { configurePdfjs } from '../shared/pdfjs'
import { type ImagesToPdfOptions, imagesToPdf, type RenderedPage, zipRenderedPages } from './index'
import { type RenderOptions, renderPdfPages, toSupportedImage } from './web'

/** Options that can cross the worker boundary: no functions and no `AbortSignal`. */
type Plain<T> = Omit<T, 'signal' | 'onProgress' | 'onPage'>

/**
 * Runs the heavy parts off the main thread: drawing pages, converting pictures, building files.
 * Comlink only passes callbacks as direct arguments, so `onProgress` and `onPage` come last:
 * wrap them in `proxy()` when calling. Call `configurePdfjs` first to say where pdf.js data files are.
 * To cancel, terminate the worker (an `AbortSignal` cannot cross the boundary).
 */
const api = {
  configurePdfjs,
  toSupportedImage,
  renderPdfPages: (
    bytes: Uint8Array,
    options: Plain<RenderOptions> = {},
    onProgress?: (fraction: number) => void,
    onPage?: (page: RenderedPage) => void,
  ) =>
    renderPdfPages(bytes, {
      ...options,
      ...(onProgress ? { onProgress } : {}),
      ...(onPage ? { onPage } : {}),
    }),
  imagesToPdf: (
    images: Uint8Array[],
    options: Plain<ImagesToPdfOptions> = {},
    onProgress?: (fraction: number) => void,
  ) => imagesToPdf(images, { ...options, ...(onProgress ? { onProgress } : {}) }),
  zipRenderedPages: (pages: RenderedPage[], baseName?: string) => zipRenderedPages(pages, baseName),
}

expose(api)

export type PdfImagesWorkerApi = typeof api
