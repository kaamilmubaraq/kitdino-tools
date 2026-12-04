/**
 * Image engines. Everything exported here is safe to import anywhere: the browser-only code
 * (`web.ts` files) does no work until a function is called, and loads codecs lazily.
 *
 * Workers are not re-exported: create them from each engine's `worker.ts`.
 */

export * as backgroundRemove from './background-remove'
export * from './favicon'
export * from './favicon/web'
export * from './image-compress'
export * from './image-compress/web'
export * from './image-convert'
export * from './image-convert/web'
export * from './image-edit'
export * from './image-edit/web'
export * from './image-meta'
export * as ocr from './ocr'
export * from './shared/batch'
export * from './shared/containers'
export * from './shared/formats'
export * from './shared/geometry'
export type { DecodedImage, EncodeFormat, EncodeOptions } from './shared/web'
export { canEncodeNatively, DEFAULT_QUALITY, decodeImage, encodeCanvas, withDecoded } from './shared/web'
export * from './svg-raster'
export * from './svg-raster/web'
