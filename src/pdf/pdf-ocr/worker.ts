import { configurePdfjs } from '@kitdino/tools/pdf/shared/pdfjs'
import { expose } from 'comlink'
import { assembleSearchablePdf, type PageOcr } from './index'
import { type OpenedPageSource, openPageSource } from './web'

let source: OpenedPageSource | undefined

const opened = () => {
  if (!source) throw new Error('Open a PDF first.')
  return source
}

/**
 * Draws PDF pages and builds the final PDF off the main thread. The page reader (tesseract.js) runs in its own
 * worker, so the page calls `ocrPages(api, reader, ...)` from `./index` with this API as the page source.
 * Call `configurePdfjs` first to say where pdf.js data files are. To cancel, terminate the worker.
 */
const api = {
  configurePdfjs,

  async open(bytes: Uint8Array, password?: string) {
    await source?.close()
    source = await openPageSource(bytes, password)
    return { pageCount: source.pageCount }
  },

  inspect: (pageNumber: number) => opened().inspect(pageNumber),
  render: (pageNumber: number, dpi: number) => opened().render(pageNumber, dpi),

  /** Puts the invisible text on the original pages and returns the new PDF. */
  assemble: (bytes: Uint8Array, pages: PageOcr[], password?: string, title?: string) =>
    assembleSearchablePdf(
      password === undefined ? bytes : { bytes, password },
      pages,
      title ? { title } : {},
    ),

  async close() {
    await source?.close()
    source = undefined
  },
}

expose(api)

export type PdfOcrWorkerApi = typeof api
