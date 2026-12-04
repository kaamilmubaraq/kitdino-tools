/**
 * Browser-only image pipeline shared by the image engines: decode, draw, resize, encode.
 *
 * Needs `createImageBitmap` and `OffscreenCanvas`, so it runs on a page or in a Web Worker, never in
 * Node. Nothing here does any work on import; every codec is loaded with `import()` when first used.
 */

import { ToolError } from '../../shared/errors'
import { buildIco, encodeBmp } from './containers'
import { detectFormat, IMAGE_FORMATS, type ImageFormat, isWritable } from './formats'
import {
  assertRenderable,
  centeredRectForRatio,
  fitInside,
  type Rect,
  type Size,
  wholePixels,
} from './geometry'
import { copyJpegMetadata } from './keep-metadata'
import { searchQuality } from './quality-search'

// ---------------------------------------------------------------------------------------------
// Decode
// ---------------------------------------------------------------------------------------------

export interface DecodedImage {
  bitmap: ImageBitmap
  width: number
  height: number
  /** What the bytes really are, from the file header (not the file name). */
  format: ImageFormat | undefined
}

/** Reads enough of the start of a file to recognise its format. */
export const sniffFormat = async (file: Blob): Promise<ImageFormat | undefined> =>
  detectFormat(new Uint8Array(await file.slice(0, 4096).arrayBuffer()))

const bytesOf = async (file: Blob) => new Uint8Array(await file.arrayBuffer())

const pixelsToBitmap = (pixels: { data: Uint8ClampedArray<ArrayBuffer>; width: number; height: number }) =>
  createImageBitmap(new ImageData(pixels.data, pixels.width, pixels.height))

/** Decoders for formats some browsers cannot read themselves. */
const decodeWithFallback = async (
  file: Blob,
  format: ImageFormat | undefined,
): Promise<ImageBitmap | undefined> => {
  if (format === 'heic') {
    const { decodeHeic } = await import('./lgpl/heic')
    return pixelsToBitmap((await decodeHeic(await bytesOf(file))) as never)
  }
  if (format === 'avif') {
    const { default: decode } = await import('@jsquash/avif/decode')
    const pixels = await decode(await file.arrayBuffer())
    return pixels ? createImageBitmap(pixels) : undefined
  }
  if (format === 'svg') {
    const { loadSvgBitmap } = await import('../svg-raster/web')
    return loadSvgBitmap(await file.text())
  }
  return undefined
}

/**
 * Opens any supported picture. Tries the browser's own decoder first (fast, off the main thread, no
 * download) and falls back to WebAssembly decoders for HEIC and AVIF. Photos are turned upright using EXIF.
 */
export const decodeImage = async (file: Blob, signal?: AbortSignal): Promise<DecodedImage> => {
  if (typeof createImageBitmap === 'undefined') {
    throw new ToolError(
      'This browser is too old to open pictures here. Please update it.',
      'browser-unsupported',
    )
  }
  signal?.throwIfAborted()
  const format = await sniffFormat(file)
  if (!format && !file.type.startsWith('image/')) {
    throw new ToolError('This file does not look like a picture we can open.', 'not-an-image')
  }

  let bitmap: ImageBitmap | undefined
  if (format !== 'svg') {
    try {
      bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
    } catch {
      // The browser cannot read it; try our own decoders below.
    }
  }
  if (!bitmap) {
    try {
      bitmap = await decodeWithFallback(file, format)
    } catch (error) {
      if (error instanceof ToolError) throw error
      // fall through to the generic message
    }
  }
  if (!bitmap) {
    throw new ToolError(
      `We could not open this ${format ? IMAGE_FORMATS[format].label : 'image'}. It may be damaged or in a format browsers cannot read.`,
      'decode-failed',
    )
  }
  signal?.throwIfAborted()
  return { bitmap, width: bitmap.width, height: bitmap.height, format }
}

/** Opens a picture, runs `work`, and always frees the pixels afterwards. */
export const withDecoded = async <T>(
  file: Blob,
  work: (image: DecodedImage) => Promise<T>,
  signal?: AbortSignal,
): Promise<T> => {
  const image = await decodeImage(file, signal)
  try {
    return await work(image)
  } finally {
    image.bitmap.close()
  }
}

// ---------------------------------------------------------------------------------------------
// Canvas and resize
// ---------------------------------------------------------------------------------------------

export const createCanvas = (size: Size): OffscreenCanvas => {
  assertRenderable(size)
  if (typeof OffscreenCanvas === 'undefined') {
    throw new ToolError(
      'This browser is too old to edit pictures here. Please update it.',
      'browser-unsupported',
    )
  }
  return new OffscreenCanvas(size.width, size.height)
}

export const context2d = (canvas: OffscreenCanvas): OffscreenCanvasRenderingContext2D => {
  const context = canvas.getContext('2d')
  if (!context) throw new ToolError('The browser could not start its drawing surface.', 'canvas-unavailable')
  return context
}

export type Drawable = ImageBitmap | OffscreenCanvas

export interface RenderOptions {
  /** Part of the source to use. Defaults to all of it. */
  crop?: Rect
  /** Output size. Defaults to the crop size. */
  size?: Size
  /** Paint this colour behind the picture (use for formats without transparency, like JPG). */
  background?: string
}

const sizeOf = (source: Drawable): Size => ({ width: source.width, height: source.height })

/**
 * Draws a picture, or part of it, at a new size. Big reductions use pica (Lanczos-style filter, much
 * sharper than the browser default); everything else uses the browser's high quality scaler.
 */
export const renderBitmap = async (
  source: Drawable,
  options: RenderOptions = {},
): Promise<OffscreenCanvas> => {
  const crop = options.crop ?? { x: 0, y: 0, ...sizeOf(source) }
  const size = options.size ?? { width: crop.width, height: crop.height }
  const out = createCanvas(size)
  const context = context2d(out)
  if (options.background) {
    context.fillStyle = options.background
    context.fillRect(0, 0, size.width, size.height)
  }

  const shrinks = size.width < crop.width && size.height < crop.height
  if (shrinks) {
    const resized = await resizeWithPica(source, crop, size)
    if (resized) {
      context.drawImage(resized, 0, 0)
      return out
    }
  }
  context.imageSmoothingEnabled = true
  context.imageSmoothingQuality = 'high'
  context.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, size.width, size.height)
  return out
}

const resizeWithPica = async (
  source: Drawable,
  crop: Rect,
  size: Size,
): Promise<OffscreenCanvas | undefined> => {
  try {
    const { default: pica } = await import('pica')
    let from: Drawable = source
    if (crop.x !== 0 || crop.y !== 0 || crop.width !== source.width || crop.height !== source.height) {
      from = createCanvas(crop)
      context2d(from).drawImage(
        source,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        crop.width,
        crop.height,
      )
    }
    return await pica().resize(from, createCanvas(size), { filter: 'mks2013' })
  } catch {
    return undefined // fall back to the browser scaler
  }
}

/** Draws the picture centred on a square canvas: `contain` keeps all of it, `cover` fills the square. */
export const renderSquare = async (
  source: Drawable,
  side: number,
  options: { fit?: 'contain' | 'cover'; padding?: number; background?: string } = {},
): Promise<OffscreenCanvas> => {
  const { fit = 'contain', padding = 0, background } = options
  const inner = Math.max(1, Math.round(side * (1 - 2 * padding)))
  if (fit === 'cover') {
    const crop = centeredRectForRatio(sizeOf(source), 1)
    return renderBitmap(source, {
      crop,
      size: { width: inner, height: inner },
      ...(background && { background }),
    })
  }
  const fitted = fitInside(sizeOf(source), { width: inner, height: inner }, true)
  const picture = await renderBitmap(source, { size: fitted })
  const out = createCanvas({ width: side, height: side })
  const context = context2d(out)
  if (background) {
    context.fillStyle = background
    context.fillRect(0, 0, side, side)
  }
  context.drawImage(picture, Math.round((side - fitted.width) / 2), Math.round((side - fitted.height) / 2))
  return out
}

// ---------------------------------------------------------------------------------------------
// Encode
// ---------------------------------------------------------------------------------------------

export type EncodeFormat = 'jpeg' | 'png' | 'webp' | 'avif' | 'bmp'

export interface EncodeOptions {
  format: EncodeFormat
  /** 0 to 1, for JPG, WebP and AVIF. */
  quality?: number
  /**
   * `fast` uses the browser's own encoder when it has one.
   * `smallest` uses MozJPEG, libwebp, libavif and OxiPNG: slower, smaller files.
   */
  engine?: 'fast' | 'smallest'
  /** Lossless WebP. */
  lossless?: boolean
}

/** Quality used when the caller gives none: high, for tools that convert rather than shrink. */
export const DEFAULT_QUALITY = { jpeg: 0.92, webp: 0.9, avif: 0.65 } as const

const nativeSupport = new Map<string, Promise<boolean>>()

/** Does this browser's canvas encoder write this MIME type? (Safari cannot write WebP or AVIF, for example.) */
export const canEncodeNatively = (mime: string): Promise<boolean> => {
  let known = nativeSupport.get(mime)
  if (!known) {
    known = (async () => {
      try {
        const canvas = createCanvas({ width: 1, height: 1 })
        context2d(canvas)
        const blob = await canvas.convertToBlob({ type: mime })
        return blob.type === mime
      } catch {
        return false
      }
    })()
    nativeSupport.set(mime, known)
  }
  return known
}

const toPercent = (quality: number) => Math.round(Math.min(1, Math.max(0, quality)) * 100)

const pixelsOf = (canvas: OffscreenCanvas) =>
  context2d(canvas).getImageData(0, 0, canvas.width, canvas.height)

const blobOf = (data: ArrayBuffer | Uint8Array<ArrayBuffer>, format: EncodeFormat) =>
  new Blob([data], { type: IMAGE_FORMATS[format].mime })

/** Writes a canvas to a file in the chosen format. */
export const encodeCanvas = async (canvas: OffscreenCanvas, options: EncodeOptions): Promise<Blob> => {
  const { format, engine = 'fast' } = options
  const mime = IMAGE_FORMATS[format].mime
  const quality =
    options.quality ??
    (format === 'jpeg' || format === 'webp' || format === 'avif' ? DEFAULT_QUALITY[format] : 1)
  const smallest = engine === 'smallest'

  switch (format) {
    case 'bmp':
      return blobOf(encodeBmp(pixelsOf(canvas)) as Uint8Array<ArrayBuffer>, 'bmp')

    case 'jpeg': {
      if (!smallest) return canvas.convertToBlob({ type: mime, quality })
      const { default: encode } = await import('@jsquash/jpeg/encode')
      return blobOf(await encode(pixelsOf(canvas), { quality: toPercent(quality) }), 'jpeg')
    }

    case 'png': {
      const png = await canvas.convertToBlob({ type: mime })
      if (!smallest) return png
      const { optimise } = await import('@jsquash/oxipng')
      return blobOf(await optimise(await png.arrayBuffer(), { level: 2 }), 'png')
    }

    case 'webp': {
      if (!smallest && !options.lossless && (await canEncodeNatively(mime))) {
        return canvas.convertToBlob({ type: mime, quality })
      }
      const { default: encode } = await import('@jsquash/webp/encode')
      const settings = options.lossless ? { lossless: 1 } : { quality: toPercent(quality) }
      return blobOf(await encode(pixelsOf(canvas), settings), 'webp')
    }

    case 'avif': {
      if (!smallest && (await canEncodeNatively(mime))) return canvas.convertToBlob({ type: mime, quality })
      const { default: encode } = await import('@jsquash/avif/encode')
      return blobOf(await encode(pixelsOf(canvas), { quality: toPercent(quality), speed: 7 }), 'avif')
    }
  }
}

export interface SaveOptions extends EncodeOptions {
  /** Stay under this many bytes: the best quality that fits is found. JPG, WebP and AVIF only. */
  targetBytes?: number
  /** JPG only: copy the camera, date, location and colour profile of this original into the result. */
  keepMetadataFrom?: Blob
  signal?: AbortSignal
  /** Called after each try when aiming for a size. */
  onTry?: () => void
}

export interface SavedImage {
  blob: Blob
  /** The quality used, 0 to 1 (undefined for PNG and BMP, which have none). */
  quality: number | undefined
  /** False when even the lowest quality is above `targetBytes`. */
  reachedTarget: boolean
}

/**
 * Writes a canvas to a file, optionally aiming for a size and keeping the original's photo info.
 * The photo info is added before the size is measured, so a target size counts it.
 */
export const encodeImage = async (canvas: OffscreenCanvas, options: SaveOptions): Promise<SavedImage> => {
  const { targetBytes, keepMetadataFrom, signal, onTry, ...encoding } = options
  const keep = async (blob: Blob): Promise<Blob> => {
    if (!keepMetadataFrom || encoding.format !== 'jpeg') return blob
    const [original, encoded] = await Promise.all([keepMetadataFrom.arrayBuffer(), blob.arrayBuffer()])
    const merged = copyJpegMetadata(new Uint8Array(original), new Uint8Array(encoded))
    return new Blob([merged as Uint8Array<ArrayBuffer>], { type: blob.type })
  }

  if (targetBytes === undefined) {
    return {
      blob: await keep(await encodeCanvas(canvas, encoding)),
      quality: encoding.quality,
      reachedTarget: true,
    }
  }
  if (encoding.format === 'png' || encoding.format === 'bmp') {
    throw new ToolError(
      'PNG and BMP have no quality setting, so we cannot aim for a size. Choose JPG or WebP.',
      'target-size-format',
    )
  }
  const found = await searchQuality(
    async (quality) => {
      const output = await keep(await encodeCanvas(canvas, { ...encoding, quality }))
      return { output, size: output.size }
    },
    {
      targetBytes,
      precision: encoding.format === 'avif' ? 0.04 : 0.01,
      ...(signal && { signal }),
      onTry: () => onTry?.(),
    },
  )
  return { blob: found.output, quality: found.quality, reachedTarget: found.reachedTarget }
}

/** Builds an `.ico` file with one square PNG per size (each up to 256 px). */
export const encodeIco = async (
  source: Drawable,
  sizes: readonly number[],
  options: { fit?: 'contain' | 'cover'; padding?: number; background?: string } = {},
): Promise<Blob> => {
  const images = []
  for (const side of sizes) {
    const edge = wholePixels(side)
    const canvas = await renderSquare(source, edge, options)
    const png = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer())
    images.push({ width: edge, height: edge, png })
  }
  return new Blob([buildIco(images) as Uint8Array<ArrayBuffer>], { type: IMAGE_FORMATS.ico.mime })
}

/** True when this format can be written by the engines. */
export const canWrite = (format: ImageFormat | undefined): boolean =>
  format !== undefined && isWritable(format)
