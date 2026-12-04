import { expose } from 'comlink'
import { useBundledQpdf } from '../pdf-security/web'
import { type CompressOptions, compressPdf } from './index'

/**
 * Runs compression off the main thread (strong mode needs the worker's OffscreenCanvas).
 * Comlink only passes callbacks as direct arguments, so `onProgress` comes last: wrap it in `proxy()`.
 * To cancel, terminate the worker.
 */
const api = {
  compressPdf: (
    bytes: Uint8Array,
    options: Omit<CompressOptions, 'signal' | 'onProgress' | 'recode'> = {},
    onProgress?: (fraction: number) => void,
  ) => compressPdf(bytes, { ...options, ...(onProgress ? { onProgress } : {}) }),
}
useBundledQpdf()

expose(api)

export type PdfCompressWorkerApi = typeof api
