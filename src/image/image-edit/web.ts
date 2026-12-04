/** image-edit in the browser. Needs `createImageBitmap` and `OffscreenCanvas` (page or Web Worker). */

import { ToolError } from '../../shared/errors'
import { type BatchItem, runBatch } from '../shared/batch'
import { IMAGE_FORMATS, type ImageFormat, renameForFormat } from '../shared/formats'
import {
  context2d,
  createCanvas,
  DEFAULT_QUALITY,
  type Drawable,
  decodeImage,
  encodeImage,
  renderBitmap,
  withDecoded,
} from '../shared/web'
import {
  type CropOptions,
  type EditFormat,
  type EditOutput,
  type EditResult,
  editFormatFor,
  LOSSLESS_STRIP_FORMATS,
  planCrop,
  planResize,
  planTransform,
  planWatermark,
  type ResizeOptions,
  resolveWatermark,
  type StripImageOptions,
  type StripImageResult,
  stripMetadata,
  type TransformOptions,
  type WatermarkOptions,
} from './index'

const nameOf = (file: Blob | File) => ('name' in file ? file.name : 'image')

const saveCanvas = async (
  canvas: OffscreenCanvas,
  file: Blob | File,
  from: ImageFormat | undefined,
  output: EditOutput & { signal?: AbortSignal },
  suffix: string,
): Promise<EditResult> => {
  const format = editFormatFor(from, output.format)
  const quality =
    output.quality ?? (format === 'png' || format === 'bmp' ? undefined : DEFAULT_QUALITY[format])
  const { blob } = await encodeImage(canvas, {
    format,
    ...(quality !== undefined && { quality }),
    ...(output.targetBytes !== undefined && { targetBytes: output.targetBytes }),
    ...(output.keepMetadata && from === 'jpeg' && { keepMetadataFrom: file }),
    ...(output.signal && { signal: output.signal }),
  })
  return {
    blob,
    name: renameForFormat(nameOf(file), format, suffix),
    width: canvas.width,
    height: canvas.height,
    format,
    bytesBefore: file.size,
    bytesAfter: blob.size,
  }
}

/** The background to paint, only for formats that cannot hold transparency. */
const backgroundFor = (format: EditFormat, output: EditOutput) =>
  IMAGE_FORMATS[format].alpha ? {} : { background: output.background ?? '#ffffff' }

/** Resizes a picture by pixels, percent or preset. Big reductions use the pica filter for sharp results. */
export const resizeImage = (file: Blob | File, options: ResizeOptions): Promise<EditResult> =>
  withDecoded(
    file,
    async ({ bitmap, width, height, format: from }) => {
      const plan = planResize({ width, height }, options)
      const format = editFormatFor(from, options.format)
      const canvas = await renderBitmap(bitmap, {
        size: plan.size,
        ...(plan.crop && { crop: plan.crop }),
        ...backgroundFor(format, options),
      })
      return saveCanvas(canvas, file, from, options, `-${plan.size.width}x${plan.size.height}`)
    },
    options.signal,
  )

/** Crops a picture to an area, a ratio or a passport size. */
export const cropImage = (file: Blob | File, options: CropOptions): Promise<EditResult> =>
  withDecoded(
    file,
    async ({ bitmap, width, height, format: from }) => {
      const plan = planCrop({ width, height }, options)
      const format = editFormatFor(from, options.format)
      const canvas = await renderBitmap(bitmap, {
        crop: plan.rect,
        ...(plan.size && { size: plan.size }),
        ...backgroundFor(format, options),
      })
      return saveCanvas(canvas, file, from, options, '-cropped')
    },
    options.signal,
  )

/** Rotates by any angle and/or mirrors a picture. Multiples of 90 degrees lose nothing. */
export const transformImage = (file: Blob | File, options: TransformOptions): Promise<EditResult> =>
  withDecoded(
    file,
    async ({ bitmap, width, height, format: from }) => {
      const plan = planTransform({ width, height }, options)
      const format = editFormatFor(from, options.format)
      const canvas = createCanvas(plan.size)
      const context = context2d(canvas)
      const fill = backgroundFor(format, options)
      if ('background' in fill && fill.background) {
        context.fillStyle = fill.background
        context.fillRect(0, 0, canvas.width, canvas.height)
      }
      context.imageSmoothingQuality = 'high'
      context.translate(canvas.width / 2, canvas.height / 2)
      context.rotate((plan.angle * Math.PI) / 180)
      context.scale(plan.flipX ? -1 : 1, plan.flipY ? -1 : 1)
      context.drawImage(bitmap as Drawable, -width / 2, -height / 2)
      return saveCanvas(canvas, file, from, options, plan.angle ? `-rotated` : '-flipped')
    },
    options.signal,
  )

/** Puts text or a logo on a picture: one mark in a corner, or a pattern across the whole picture. */
export const watermarkImage = (file: Blob | File, options: WatermarkOptions): Promise<EditResult> =>
  withDecoded(
    file,
    async ({ bitmap, width, height, format: from }) => {
      const { text, size, opacity, color } = resolveWatermark(options)
      const short = Math.min(width, height)
      const logo = options.image ? (await decodeImage(options.image, options.signal)).bitmap : undefined
      try {
        const format = editFormatFor(from, options.format)
        const canvas = await renderBitmap(bitmap, backgroundFor(format, options))
        const context = context2d(canvas)

        const fontSize = Math.max(8, Math.round((short * size) / 100))
        context.font = `700 ${fontSize}px system-ui, "Segoe UI", Helvetica, Arial, sans-serif`
        const mark = logo
          ? { width: (short * size) / 100, height: ((short * size) / 100) * (logo.height / logo.width) }
          : { width: context.measureText(text).width, height: fontSize * 1.2 }

        const plan = planWatermark({ width, height }, mark, options)
        context.globalAlpha = opacity
        context.fillStyle = color
        context.textAlign = 'center'
        context.textBaseline = 'middle'
        context.translate(width / 2, height / 2)
        context.rotate((plan.angle * Math.PI) / 180)
        for (const center of plan.centers) {
          if (logo)
            context.drawImage(
              logo,
              center.x - mark.width / 2,
              center.y - mark.height / 2,
              mark.width,
              mark.height,
            )
          else context.fillText(text, center.x, center.y)
        }
        return saveCanvas(canvas, file, from, options, '-watermarked')
      } finally {
        logo?.close()
      }
    },
    options.signal,
  )

/**
 * Removes EXIF, GPS and other hidden data. By default edits the file bytes (JPG, PNG, WebP), so the
 * picture is not re-compressed. Other formats are redrawn, which also removes everything.
 */
export const stripImageMetadata = async (
  file: Blob | File,
  options: StripImageOptions = {},
): Promise<StripImageResult> => {
  const method = options.method ?? 'auto'
  return withDecoded(
    file,
    async ({ bitmap, width, height, format: from }) => {
      const canLossless = from !== undefined && LOSSLESS_STRIP_FORMATS.includes(from)
      if (method === 'lossless' && !canLossless) {
        throw new ToolError(
          'Only JPG, PNG and WebP can be cleaned without re-saving. Choose "re-save" for this file.',
          'strip-unsupported',
        )
      }
      if (canLossless && method !== 'reencode') {
        const cleaned = stripMetadata(new Uint8Array(await file.arrayBuffer()), {
          ...(options.keepColorProfile !== undefined && { keepColorProfile: options.keepColorProfile }),
          ...(options.keepOrientation !== undefined && { keepOrientation: options.keepOrientation }),
        })
        const format = cleaned.format as EditFormat
        const blob = new Blob([cleaned.bytes as Uint8Array<ArrayBuffer>], {
          type: IMAGE_FORMATS[format].mime,
        })
        return {
          blob,
          name: renameForFormat(nameOf(file), format, '-clean'),
          width,
          height,
          format,
          bytesBefore: file.size,
          bytesAfter: blob.size,
          removed: cleaned.removed,
          method: 'lossless' as const,
        }
      }
      // Redrawing a decoded picture carries over none of the original's metadata.
      const format = editFormatFor(from)
      const canvas = await renderBitmap(bitmap, backgroundFor(format, {}))
      const saved = await saveCanvas(canvas, file, from, { quality: 0.95 }, '-clean')
      return { ...saved, removed: ['All embedded data'], method: 'reencode' as const }
    },
    options.signal,
  )
}

const batch = <O extends { onProgress?: (fraction: number) => void; signal?: AbortSignal }, R>(
  files: readonly File[],
  options: O,
  work: (file: File, settings: Omit<O, 'onProgress' | 'signal'>) => Promise<R>,
): Promise<BatchItem<R>[]> => {
  const { onProgress, signal, ...settings } = options
  return runBatch(files, (file) => work(file, settings), {
    ...(onProgress && { onProgress }),
    ...(signal && { signal }),
  })
}

export const resizeImages = (files: readonly File[], options: ResizeOptions) =>
  batch(files, options, resizeImage)
export const cropImages = (files: readonly File[], options: CropOptions) => batch(files, options, cropImage)
export const transformImages = (files: readonly File[], options: TransformOptions) =>
  batch(files, options, transformImage)
export const watermarkImages = (files: readonly File[], options: WatermarkOptions) =>
  batch(files, options, watermarkImage)
export const stripImagesMetadata = (files: readonly File[], options: StripImageOptions = {}) =>
  batch(files, options, stripImageMetadata)
