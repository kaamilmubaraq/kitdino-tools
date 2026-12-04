/**
 * Runs the cut-out model off the main thread. Use with Comlink:
 *
 *   const api = Comlink.wrap<BackgroundRemoveWorker>(new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }))
 *   const info = await api.load({ model: 'birefnet-lite' }, Comlink.proxy(onDownload))
 *   const mask = await api.segment(file, Comlink.proxy(onProgress))
 *
 * The callbacks are the last argument, wrapped with `Comlink.proxy`. The model stays loaded until `dispose`, so
 * many pictures can be handled one after another. To cancel, terminate the worker.
 * Drawing the result (`renderCutout`) is cheap and is done by the caller, so it can follow slider changes.
 */

import { expose, transfer } from 'comlink'
import type { MaskImage } from './index'
import {
  type DownloadProgress,
  detectDevice,
  type LoadOptions,
  loadSegmenter,
  type Segmenter,
  type SegmenterInfo,
} from './web'

let current: Segmenter | undefined

const api = {
  detectDevice,

  /** Loads (and on first use downloads) a model. Replaces any model loaded before. */
  async load(
    options: Omit<LoadOptions, 'onDownload' | 'signal'> = {},
    onDownload?: (progress: DownloadProgress) => void,
  ): Promise<SegmenterInfo> {
    await current?.dispose()
    current = undefined
    current = await loadSegmenter({ ...options, ...(onDownload && { onDownload }) })
    const { model, device, dtype, megabytes } = current
    return { model, device, dtype, megabytes }
  },

  /** Finds the subject of one picture with the loaded model. The mask's buffer is moved, not copied. */
  async segment(file: Blob, onProgress?: (fraction: number) => void): Promise<MaskImage> {
    if (!current) throw new Error('Load a model first.')
    const mask = await current.segment(file, onProgress ? { onProgress } : {})
    return transfer(mask, [mask.data.buffer]) as MaskImage
  },

  async dispose() {
    await current?.dispose()
    current = undefined
  },
}

expose(api)

export type BackgroundRemoveWorker = typeof api
