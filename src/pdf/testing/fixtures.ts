import { PDFDocument, StandardFonts } from '@cantoo/pdf-lib'
import { zlibSync } from 'fflate'
import { extractPdfText } from '../pdf-text'

/** Test helpers: tiny generated files, so no binary fixtures are committed. */

/** A PDF with one page per entry, each page showing its text so order can be checked. */
export async function makeTextPdf(
  texts: readonly string[],
  size: [number, number] = [300, 400],
): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Helvetica)
  for (const text of texts) {
    doc.addPage(size).drawText(text, { x: 40, y: 300, size: 24, font })
  }
  return doc.save()
}

/** The text of every page, trimmed, read back with pdf.js. */
export async function pageTexts(bytes: Uint8Array): Promise<string[]> {
  const { pages } = await extractPdfText(bytes)
  return pages.map((page) => page.text.trim())
}

/** A file that starts with a JPEG header of the given size (and optional EXIF turn): enough for pdf-lib to embed it. */
export function makeJpegHeader(
  width: number,
  height: number,
  channels: 1 | 3 = 3,
  orientation?: number,
): Uint8Array {
  const components = Array.from({ length: channels }, (_, index) => [index + 1, 0x11, 0])
  const length = 8 + channels * 3
  // EXIF block with one tag: Orientation (0x0112).
  const tiff = [
    0x4d,
    0x4d,
    0,
    0x2a,
    0,
    0,
    0,
    8,
    0,
    1,
    0x01,
    0x12,
    0,
    3,
    0,
    0,
    0,
    1,
    0,
    orientation ?? 1,
    0,
    0,
    0,
    0,
    0,
    0,
  ]
  const exif = orientation ? [0xff, 0xe1, 0, 2 + 6 + tiff.length, 0x45, 0x78, 0x69, 0x66, 0, 0, ...tiff] : []
  return Uint8Array.from([
    0xff,
    0xd8,
    ...exif,
    0xff,
    0xc0,
    length >> 8,
    length & 0xff,
    8,
    height >> 8,
    height & 0xff,
    width >> 8,
    width & 0xff,
    channels,
    ...components.flat(),
    0xff,
    0xd9,
  ])
}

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

/** A solid-colour RGB PNG. */
export function makePng(
  width: number,
  height: number,
  rgb: [number, number, number] = [200, 30, 30],
): Uint8Array {
  const row = Uint8Array.from([0, ...Array.from({ length: width }, () => rgb).flat()])
  const raw = new Uint8Array(row.length * height)
  for (let y = 0; y < height; y++) raw.set(row, y * row.length)

  const chunk = (type: string, data: Uint8Array) => {
    const body = new Uint8Array(4 + data.length)
    body.set([...type].map((char) => char.charCodeAt(0)))
    body.set(data, 4)
    const out = new Uint8Array(12 + data.length)
    const view = new DataView(out.buffer)
    view.setUint32(0, data.length)
    out.set(body, 4)
    view.setUint32(8 + data.length, crc32(body))
    return out
  }
  const header = new Uint8Array(13)
  const view = new DataView(header.buffer)
  view.setUint32(0, width)
  view.setUint32(4, height)
  header.set([8, 2, 0, 0, 0], 8)

  const parts = [
    Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', zlibSync(raw)),
    chunk('IEND', new Uint8Array(0)),
  ]
  return Uint8Array.from(parts.flatMap((part) => [...part]))
}
