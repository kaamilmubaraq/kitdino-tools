import { expose } from 'comlink'
import { configurePdfjs } from '../shared/pdfjs'
import { extractPdfText, type TextOptions } from './index'

/**
 * Runs text extraction off the main thread. Comlink only passes callbacks as direct arguments,
 * so `onProgress` comes last: wrap it in `proxy()`. Call `configurePdfjs` first to say where
 * pdf.js data files are. To cancel, terminate the worker.
 */
const api = {
  configurePdfjs,
  extractPdfText: (
    bytes: Uint8Array,
    options: Omit<TextOptions, 'signal' | 'onProgress'> = {},
    onProgress?: (fraction: number) => void,
  ) => extractPdfText(bytes, { ...options, ...(onProgress ? { onProgress } : {}) }),
}

expose(api)

export type PdfTextWorkerApi = typeof api
