/**
 * Runs image-convert off the main thread. Use with Comlink:
 *
 *   const api = Comlink.wrap<ImageConvertWorker>(new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }))
 *   const result = await api.convertImage(file, { to: 'webp' }, Comlink.proxy(onProgress))
 *
 * The progress callback is the last argument, wrapped with `Comlink.proxy`. To cancel, terminate the worker.
 * SVG inputs need the page (they are drawn through an image element), so convert those on the main thread.
 */

import { expose } from 'comlink'
import { withProgressArg } from '../../shared/worker-args'
import { convertImage, convertImages } from './web'

const api = {
  convertImage: withProgressArg(convertImage),
  convertImages: withProgressArg(convertImages),
}

expose(api)

export type ImageConvertWorker = typeof api
