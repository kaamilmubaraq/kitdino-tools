/**
 * Runs page detection and flattening off the main thread. Use with Comlink:
 *
 *   const api = Comlink.wrap<DocumentScannerWorker>(new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }))
 *   const { corners } = await api.detect(photo)
 *   const { blob } = await api.render(photo, corners, { filter: 'scan', rotation: 0, maxSide: 900 })
 *
 * OpenCV (about 11 MB) starts on the first call. To cancel, terminate the worker.
 */

import { expose } from 'comlink'
import type { Corners } from './index'
import {
  buildPdf,
  type Detection,
  detectPage,
  loadOpenCv,
  type Rendered,
  type RenderOptions,
  renderPage,
  type ScannedPage,
} from './web'

const api = {
  /** Starts OpenCV ahead of the first photo. */
  async warmUp(): Promise<void> {
    await loadOpenCv()
  },
  detect: (file: Blob): Promise<Detection> => detectPage(file),
  render: (file: Blob, corners: Corners, options: RenderOptions): Promise<Rendered> =>
    renderPage(file, corners, options),
  pdf: (pages: ScannedPage[], size: 'fit' | 'a4' | 'letter'): Promise<Uint8Array> => buildPdf(pages, size),
}

expose(api)

export type DocumentScannerWorker = typeof api
