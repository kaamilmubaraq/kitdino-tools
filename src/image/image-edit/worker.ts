/**
 * Runs image-edit off the main thread (see `image-convert/worker.ts` for how to call it with Comlink).
 * The progress callback is the last argument, wrapped with `Comlink.proxy`; terminate the worker to cancel.
 */

import { expose } from 'comlink'
import { withProgressArg } from '../../shared/worker-args'
import {
  cropImage,
  cropImages,
  resizeImage,
  resizeImages,
  stripImageMetadata,
  stripImagesMetadata,
  transformImage,
  transformImages,
  watermarkImage,
  watermarkImages,
} from './web'

const api = {
  resizeImage: withProgressArg(resizeImage),
  resizeImages: withProgressArg(resizeImages),
  cropImage: withProgressArg(cropImage),
  cropImages: withProgressArg(cropImages),
  transformImage: withProgressArg(transformImage),
  transformImages: withProgressArg(transformImages),
  watermarkImage: withProgressArg(watermarkImage),
  watermarkImages: withProgressArg(watermarkImages),
  stripImageMetadata: withProgressArg(stripImageMetadata),
  stripImagesMetadata: withProgressArg(stripImagesMetadata),
}

expose(api)

export type ImageEditWorker = typeof api
