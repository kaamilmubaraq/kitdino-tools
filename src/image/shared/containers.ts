/** Small, dependency-free writers for the two image containers the browser cannot encode: BMP and ICO. */

import { ToolError } from '../../shared/errors'

export interface RgbaImage {
  width: number
  height: number
  /** Pixels as RGBA, 4 bytes each, top row first (the layout of `ImageData`). */
  data: Uint8ClampedArray | Uint8Array
}

/**
 * Writes a 24-bit BMP. BMP has no reliable transparency, so pixels are blended onto `background`
 * (white by default).
 */
export const encodeBmp = (
  image: RgbaImage,
  background: readonly [number, number, number] = [255, 255, 255],
) => {
  const { width, height, data } = image
  if (width < 1 || height < 1) throw new ToolError('This image has no pixels to save.', 'empty-image')
  const rowBytes = Math.ceil((width * 3) / 4) * 4
  const pixelBytes = rowBytes * height
  const out = new Uint8Array(54 + pixelBytes)
  const view = new DataView(out.buffer)

  out[0] = 0x42 // "B"
  out[1] = 0x4d // "M"
  view.setUint32(2, out.length, true)
  view.setUint32(10, 54, true) // where the pixels start
  view.setUint32(14, 40, true) // BITMAPINFOHEADER size
  view.setInt32(18, width, true)
  view.setInt32(22, height, true) // positive height: rows are stored bottom to top
  view.setUint16(26, 1, true) // colour planes
  view.setUint16(28, 24, true) // bits per pixel
  view.setUint32(34, pixelBytes, true)
  view.setInt32(38, 2835, true) // 72 DPI
  view.setInt32(42, 2835, true)

  for (let y = 0; y < height; y++) {
    let to = 54 + (height - 1 - y) * rowBytes
    for (let x = 0; x < width; x++) {
      const from = (y * width + x) * 4
      const alpha = data[from + 3]! / 255
      for (const channel of [2, 1, 0] as const) {
        out[to++] = Math.round(data[from + channel]! * alpha + background[channel] * (1 - alpha))
      }
    }
  }
  return out
}

export interface IcoImage {
  width: number
  height: number
  /** The picture as a finished PNG file. */
  png: Uint8Array
}

/** Builds a `.ico` file that holds one PNG per size (supported by every browser and Windows Vista and later). */
export const buildIco = (images: readonly IcoImage[]): Uint8Array => {
  if (images.length === 0) throw new ToolError('Add at least one size to build an icon.', 'ico-empty')
  for (const image of images) {
    if (image.width < 1 || image.height < 1 || image.width > 256 || image.height > 256) {
      throw new ToolError('Icon sizes must be between 1 and 256 pixels.', 'ico-size')
    }
  }
  const headerBytes = 6 + images.length * 16
  const out = new Uint8Array(headerBytes + images.reduce((sum, image) => sum + image.png.length, 0))
  const view = new DataView(out.buffer)
  view.setUint16(2, 1, true) // type 1 = icon
  view.setUint16(4, images.length, true)

  let offset = headerBytes
  images.forEach((image, index) => {
    const entry = 6 + index * 16
    out[entry] = image.width === 256 ? 0 : image.width // 0 means 256
    out[entry + 1] = image.height === 256 ? 0 : image.height
    view.setUint16(entry + 4, 1, true) // colour planes
    view.setUint16(entry + 6, 32, true) // bits per pixel
    view.setUint32(entry + 8, image.png.length, true)
    view.setUint32(entry + 12, offset, true)
    out.set(image.png, offset)
    offset += image.png.length
  })
  return out
}

export interface IcoEntry {
  width: number
  height: number
  bytes: number
  offset: number
}

/** Lists the pictures inside an `.ico` file without decoding them. */
export const readIcoDirectory = (file: Uint8Array): IcoEntry[] => {
  const view = new DataView(file.buffer, file.byteOffset, file.byteLength)
  if (file.length < 6 || view.getUint16(0, true) !== 0 || view.getUint16(2, true) !== 1) {
    throw new ToolError('This is not a valid ICO file.', 'ico-invalid')
  }
  const count = view.getUint16(4, true)
  if (file.length < 6 + count * 16) throw new ToolError('This ICO file is cut off.', 'ico-invalid')
  return Array.from({ length: count }, (_, index) => {
    const entry = 6 + index * 16
    return {
      width: file[entry]! || 256,
      height: file[entry + 1]! || 256,
      bytes: view.getUint32(entry + 8, true),
      offset: view.getUint32(entry + 12, true),
    }
  })
}
