import { expose } from 'comlink'
import { configurePdfjs } from '../shared/pdfjs'
import { type ComparePdfTextOptions, comparePdfText } from './index'
import {
  type ComparisonSession,
  type OpenComparisonOptions,
  openComparison,
  type PageDiffResult,
  type RenderedPair,
  type ScanEntry,
} from './web'

/**
 * Runs comparisons off the main thread. Call `configurePdfjs` first to say where pdf.js data files are.
 * Comlink only passes callbacks as direct arguments, so `onProgress` comes last: wrap it in `proxy()`.
 * Visual comparison keeps both files open between calls: `openComparison`, then `renderPair` and
 * `diffPage` as often as you like, then `closeComparison`. To cancel, terminate the worker.
 */
let session: ComparisonSession | undefined

const current = () => {
  if (!session) throw new Error('Open the comparison first.')
  return session
}

const api = {
  configurePdfjs,
  comparePdfText: (
    before: Uint8Array,
    after: Uint8Array,
    options: Omit<ComparePdfTextOptions, 'signal' | 'onProgress'> = {},
    onProgress?: (fraction: number) => void,
  ) => comparePdfText(before, after, { ...options, ...(onProgress ? { onProgress } : {}) }),
  async openComparison(before: Uint8Array, after: Uint8Array, options: OpenComparisonOptions = {}) {
    await session?.close()
    session = undefined
    session = await openComparison(before, after, options)
    return { pageCountBefore: session.pageCountBefore, pageCountAfter: session.pageCountAfter }
  },
  renderPair: (pageNumber: number): Promise<RenderedPair> => current().renderPair(pageNumber),
  diffPage: (pageNumber: number, threshold: number): Promise<PageDiffResult> =>
    current().diffPage(pageNumber, threshold),
  scanPages: (threshold: number, onProgress?: (fraction: number) => void): Promise<ScanEntry[]> =>
    current().scanPages(threshold, onProgress),
  async closeComparison() {
    await session?.close()
    session = undefined
  },
}

expose(api)

export type PdfCompareWorkerApi = typeof api
