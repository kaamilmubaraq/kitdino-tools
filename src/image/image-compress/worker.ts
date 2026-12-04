/**
 * Runs image-compress off the main thread (see `image-convert/worker.ts` for how to call it with Comlink).
 * The progress callback is the last argument, wrapped with `Comlink.proxy`; terminate the worker to cancel.
 */

import { expose } from 'comlink'
import { withProgressArg } from '../../shared/worker-args'
import { compressImage, compressImages } from './web'

const api = {
  compressImage: withProgressArg(compressImage),
  compressImages: withProgressArg(compressImages),
}

expose(api)

export type ImageCompressWorker = typeof api
