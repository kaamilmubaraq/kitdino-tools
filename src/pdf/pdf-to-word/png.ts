import { zlibSync } from 'fflate'

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

const crc32 = (bytes: Uint8Array) => {
  let c = 0xffffffff
  for (const byte of bytes) c = crcTable[(c ^ byte) & 0xff]! ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  const body = new Uint8Array(4 + data.length)
  for (let i = 0; i < 4; i++) body[i] = type.charCodeAt(i)
  body.set(data, 4)
  const out = new Uint8Array(12 + data.length)
  const view = new DataView(out.buffer)
  view.setUint32(0, data.length)
  out.set(body, 4)
  view.setUint32(8 + data.length, crc32(body))
  return out
}

/** How many colour values each pixel has in the raw data: grey 1, RGB 3, RGBA 4. */
export type PixelChannels = 1 | 3 | 4

/**
 * Encodes raw 8-bit pixels (grey, RGB or RGBA, row after row) as a PNG file.
 * Used for pictures pulled out of a PDF, which pdf.js hands over as raw pixels.
 */
export function encodePng(
  width: number,
  height: number,
  channels: PixelChannels,
  pixels: Uint8Array | Uint8ClampedArray,
): Uint8Array {
  const rowLength = width * channels
  const raw = new Uint8Array((rowLength + 1) * height)
  for (let y = 0; y < height; y++) {
    // Filter type 0 (none) at the start of each row.
    raw.set(pixels.subarray(y * rowLength, (y + 1) * rowLength), y * (rowLength + 1) + 1)
  }
  const header = new Uint8Array(13)
  const view = new DataView(header.buffer)
  view.setUint32(0, width)
  view.setUint32(4, height)
  header[8] = 8
  header[9] = channels === 1 ? 0 : channels === 3 ? 2 : 6
  const parts = [
    Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', zlibSync(raw, { level: 6 })),
    chunk('IEND', new Uint8Array(0)),
  ]
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0))
  let offset = 0
  for (const part of parts) {
    out.set(part, offset)
    offset += part.length
  }
  return out
}

/** Expands 1-bit-per-pixel grey rows (each row padded to whole bytes) to 8-bit grey. */
export function expandBitmap(
  width: number,
  height: number,
  bits: Uint8Array | Uint8ClampedArray,
): Uint8Array {
  const rowBytes = Math.ceil(width / 8)
  const out = new Uint8Array(width * height)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const bit = (bits[y * rowBytes + (x >> 3)]! >> (7 - (x & 7))) & 1
      out[y * width + x] = bit ? 255 : 0
    }
  }
  return out
}
