import { configurePdfjs } from '@kitdino/tools/pdf/shared/pdfjs'
import { expose } from 'comlink'
import { convertPdfToDocx, type PdfToDocxOptions } from './index'

/**
 * Runs PDF to Word off the main thread. Comlink only passes callbacks as direct arguments,
 * so `onProgress` comes last: wrap it in `proxy()`. Call `configurePdfjs` first to say where
 * pdf.js data files are. To cancel, terminate the worker.
 */
const api = {
  configurePdfjs,
  convertPdfToDocx: (
    bytes: Uint8Array,
    options: Omit<PdfToDocxOptions, 'signal' | 'onProgress'> = {},
    onProgress?: (fraction: number) => void,
  ) => convertPdfToDocx(bytes, { ...options, ...(onProgress ? { onProgress } : {}) }),
}

expose(api)

export type PdfConvertWorkerApi = typeof api
