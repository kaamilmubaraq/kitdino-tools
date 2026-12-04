/** image-convert in the browser. Needs `createImageBitmap` and `OffscreenCanvas` (page or Web Worker). */

import { type BatchItem, runBatch } from '../shared/batch'
import { IMAGE_FORMATS } from '../shared/formats'
import { fitInside } from '../shared/geometry'
import { type EncodeFormat, encodeIco, encodeImage, renderBitmap, withDecoded } from '../shared/web'
import { type ConvertOptions, type ConvertResult, convertedName, resolveConvertOptions } from './index'

/** Converts one picture. HEIC and AVIF inputs work even where the browser cannot open them. */
export const convertImage = async (file: Blob | File, input: ConvertOptions): Promise<ConvertResult> => {
  const options = resolveConvertOptions(input)
  const { signal } = input
  const name = 'name' in file ? file.name : 'image'

  return withDecoded(
    file,
    async ({ bitmap, width, height, format: from }) => {
      input.onProgress?.(0.1)
      let blob: Blob
      let outSize = { width, height }

      if (options.to === 'ico') {
        blob = await encodeIco(bitmap, options.icoSizes)
        outSize = { width: Math.max(...options.icoSizes), height: Math.max(...options.icoSizes) }
      } else {
        if (options.maxSide)
          outSize = fitInside({ width, height }, { width: options.maxSide, height: options.maxSide })
        const keepsAlpha = IMAGE_FORMATS[options.to].alpha
        const canvas = await renderBitmap(bitmap, {
          size: outSize,
          ...(!keepsAlpha && { background: options.background }),
        })
        signal?.throwIfAborted()
        input.onProgress?.(0.5)
        let tries = 0
        const saved = await encodeImage(canvas, {
          format: options.to as EncodeFormat,
          engine: options.engine,
          lossless: options.lossless,
          ...(options.quality !== undefined && { quality: options.quality }),
          ...(options.targetBytes !== undefined && {
            targetBytes: options.targetBytes,
            onTry: () => input.onProgress?.(Math.min(0.95, 0.5 + ++tries / 16)),
          }),
          ...(options.keepMetadata && { keepMetadataFrom: file }),
          ...(signal && { signal }),
        })
        blob = saved.blob
      }
      input.onProgress?.(1)
      return {
        blob,
        name: convertedName(name, options.to),
        ...outSize,
        from,
        to: options.to,
        bytesBefore: file.size,
        bytesAfter: blob.size,
      }
    },
    signal,
  )
}

/** Converts many pictures one after another. A file that fails is reported and the rest continue. */
export const convertImages = (
  files: readonly File[],
  options: ConvertOptions,
): Promise<BatchItem<ConvertResult>[]> => {
  const { onProgress, signal, ...settings } = options
  return runBatch(files, (file) => convertImage(file, settings), {
    ...(onProgress && { onProgress }),
    ...(signal && { signal }),
  })
}
