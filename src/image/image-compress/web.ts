/** image-compress in the browser. Needs `createImageBitmap` and `OffscreenCanvas` (page or Web Worker). */

import { ToolError } from '../../shared/errors'
import { type BatchItem, runBatch } from '../shared/batch'
import { IMAGE_FORMATS } from '../shared/formats'
import { fitInside } from '../shared/geometry'
import { encodeCanvas, renderBitmap, withDecoded } from '../shared/web'
import {
  type CompressFormat,
  type CompressOptions,
  compressedName,
  outputFormatFor,
  resolveCompressOptions,
  savedFraction,
  searchQuality,
} from './index'

export interface CompressResult {
  blob: Blob
  name: string
  width: number
  height: number
  format: CompressFormat
  bytesBefore: number
  bytesAfter: number
  /** 0 to 1: how much smaller the file got. */
  savedFraction: number
  /** True when compressing made the file bigger, so the original is returned untouched. */
  keptOriginal: boolean
  /** In `target-size` mode: false when even the lowest quality stayed above the target. */
  reachedTarget: boolean
  /** The quality used, 0 to 1 (undefined for PNG, which is lossless). */
  quality: number | undefined
}

/** Compresses one picture to a quality or to a target size. */
export const compressImage = async (file: Blob | File, input: CompressOptions): Promise<CompressResult> => {
  const options = resolveCompressOptions(input)
  const { signal } = input
  const name = 'name' in file ? file.name : 'image'

  return withDecoded(
    file,
    async ({ bitmap, width, height, format: from }) => {
      const format = outputFormatFor(from, options.format)
      const size = options.maxSide
        ? fitInside({ width, height }, { width: options.maxSide, height: options.maxSide })
        : { width, height }
      const resized = size.width !== width || size.height !== height
      const canvas = await renderBitmap(bitmap, {
        size,
        ...(!IMAGE_FORMATS[format].alpha && { background: options.background }),
      })

      let blob: Blob
      let quality: number | undefined
      let reachedTarget = true

      if (format === 'png') {
        if (options.mode === 'target-size') {
          throw new ToolError(
            'PNG has no quality setting, so we cannot aim for a size. Choose WebP or JPG for a target size.',
            'compress-png-target',
          )
        }
        blob = await encodeCanvas(canvas, { format, engine: 'smallest' })
      } else if (options.mode === 'target-size') {
        let done = 0
        const found = await searchQuality(
          async (q) => {
            const output = await encodeCanvas(canvas, { format, quality: q, engine: 'smallest' })
            return { output, size: output.size }
          },
          {
            targetBytes: options.targetBytes as number,
            precision: format === 'avif' ? 0.04 : 0.01,
            ...(signal && { signal }),
            onTry: () => input.onProgress?.(Math.min(0.95, ++done / 8)),
          },
        )
        blob = found.output
        quality = found.quality
        reachedTarget = found.reachedTarget
      } else {
        quality = options.quality
        blob = await encodeCanvas(canvas, { format, quality, engine: 'smallest' })
      }

      const sameFormat = from === format
      const keepOriginal = options.mode === 'quality' && sameFormat && !resized && blob.size >= file.size
      const out = keepOriginal ? file : blob
      input.onProgress?.(1)
      return {
        blob: out,
        name: keepOriginal ? name : compressedName(name, format),
        ...size,
        format,
        bytesBefore: file.size,
        bytesAfter: out.size,
        savedFraction: savedFraction(file.size, out.size),
        keptOriginal: keepOriginal,
        reachedTarget,
        quality,
      }
    },
    signal,
  )
}

/** Compresses many pictures one after another. A file that fails is reported and the rest continue. */
export const compressImages = (
  files: readonly File[],
  options: CompressOptions,
): Promise<BatchItem<CompressResult>[]> => {
  const { onProgress, signal, ...settings } = options
  return runBatch(files, (file) => compressImage(file, settings), {
    ...(onProgress && { onProgress }),
    ...(signal && { signal }),
  })
}
