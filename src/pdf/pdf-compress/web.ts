import type { JpegRecoder } from './images'

/**
 * Re-encodes a JPEG with the browser's own decoder and encoder (works in a Web Worker).
 * Keeps the aspect ratio, never enlarges, and returns `undefined` if the browser cannot decode it.
 */
export const canvasJpegRecoder: JpegRecoder = async (jpeg, { width, height, quality, maxDimension }) => {
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(new Blob([jpeg as BlobPart], { type: 'image/jpeg' }))
  } catch {
    return undefined
  }
  const scale = Math.min(1, maxDimension / Math.max(bitmap.width || width, bitmap.height || height))
  const targetWidth = Math.max(1, Math.round(bitmap.width * scale))
  const targetHeight = Math.max(1, Math.round(bitmap.height * scale))
  const canvas = new OffscreenCanvas(targetWidth, targetHeight)
  const context = canvas.getContext('2d')
  if (!context) return undefined
  context.drawImage(bitmap, 0, 0, targetWidth, targetHeight)
  bitmap.close()
  const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality })
  return { bytes: new Uint8Array(await blob.arrayBuffer()), width: targetWidth, height: targetHeight }
}
