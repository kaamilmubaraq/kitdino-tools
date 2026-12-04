import type { PDFDict, PDFRawStream, PDFRef } from '@cantoo/pdf-lib'
import { type RunOptions, throwIfAborted } from '../../shared/options'
import { loadPdf, loadPdfLib, type PdfInput } from '../shared/load'

/** A request to shrink one JPEG. The recoder decides how (canvas in browsers). */
export interface JpegRequest {
  /** Pixel size of the JPEG as stored in the PDF. */
  width: number
  height: number
  /** JPEG quality from 0.1 to 1. */
  quality: number
  /** Longest side the result may have, in pixels. Never enlarges. */
  maxDimension: number
}

export interface RecodedJpeg {
  bytes: Uint8Array
  width: number
  height: number
}

/** Decodes a JPEG and encodes it again smaller. Return `undefined` to leave the image as it is. */
export type JpegRecoder = (jpeg: Uint8Array, request: JpegRequest) => Promise<RecodedJpeg | undefined>

export interface RecompressOptions extends RunOptions {
  /** JPEG quality from 0.1 to 1. Default 0.6. */
  quality?: number
  /** Longest side of an image in pixels. Default 1600. */
  maxDimension?: number
  /** Images smaller than this many bytes are left alone. Default 8000. */
  minBytes?: number
  password?: string
}

/** A new image must be at least this much smaller to be worth the quality loss. */
const WORTHWHILE = 0.95

/** Finds JPEG images pdf-lib can describe, in the colour spaces a canvas decodes correctly. */
async function isRecodable(dict: PDFDict): Promise<boolean> {
  const { PDFName, PDFArray, PDFBool, PDFNumber, PDFRawStream } = await loadPdfLib()
  const name = (key: string) => PDFName.of(key)
  if (dict.lookup(name('Subtype')) !== name('Image')) return false
  const filter = dict.lookup(name('Filter'))
  const onlyJpeg =
    filter === name('DCTDecode') ||
    (filter instanceof PDFArray && filter.size() === 1 && filter.lookup(0) === name('DCTDecode'))
  if (!onlyJpeg) return false
  if (dict.lookup(name('ImageMask')) === PDFBool.True) return false
  // A /Decode array or /Mask would no longer match the new pixels.
  if (dict.has(name('Decode')) || dict.has(name('Mask'))) return false
  const bits = dict.lookup(name('BitsPerComponent'))
  if (bits instanceof PDFNumber && bits.asNumber() !== 8) return false

  const space = dict.lookup(name('ColorSpace'))
  if (space === name('DeviceRGB') || space === name('DeviceGray')) return true
  if (space instanceof PDFArray && space.lookup(0) === name('ICCBased')) {
    const profile = space.lookup(1)
    const components = profile instanceof PDFRawStream ? profile.dict.lookup(name('N')) : undefined
    return components instanceof PDFNumber && [1, 3].includes(components.asNumber())
  }
  return false
}

/**
 * Re-encodes the JPEG images inside a PDF with `recode` and swaps in the smaller ones.
 * Text, vectors and every other kind of image stay exactly as they are.
 * The result is not encrypted, even when the input was.
 */
export async function recompressJpegImages(
  input: PdfInput,
  recode: JpegRecoder,
  options: RecompressOptions = {},
): Promise<{ bytes: Uint8Array; recompressed: number }> {
  const lib = await loadPdfLib()
  const { PDFName, PDFNumber, PDFRawStream: RawStream } = lib
  const numberOf = (value: unknown) => (value instanceof PDFNumber ? value.asNumber() : 0)
  const { quality = 0.6, maxDimension = 1600, minBytes = 8000 } = options
  const doc = await loadPdf(input)
  const candidates: [PDFRef, PDFRawStream][] = []
  for (const [ref, object] of doc.context.enumerateIndirectObjects()) {
    if (
      object instanceof RawStream &&
      object.getContentsSize() >= minBytes &&
      (await isRecodable(object.dict))
    ) {
      candidates.push([ref, object])
    }
  }

  let recompressed = 0
  for (const [position, [ref, stream]] of candidates.entries()) {
    throwIfAborted(options.signal)
    const width = numberOf(stream.dict.lookup(PDFName.of('Width')))
    const height = numberOf(stream.dict.lookup(PDFName.of('Height')))
    const original = stream.getContents()
    const result = await recode(original, { width, height, quality, maxDimension })
    if (result && result.bytes.length < original.length * WORTHWHILE) {
      const dict = doc.context.obj({
        Type: 'XObject',
        Subtype: 'Image',
        Width: result.width,
        Height: result.height,
        ColorSpace: 'DeviceRGB',
        BitsPerComponent: 8,
        Filter: 'DCTDecode',
      })
      const softMask = stream.dict.get(PDFName.of('SMask'))
      if (softMask) dict.set(PDFName.of('SMask'), softMask)
      doc.context.assign(ref, RawStream.of(dict, result.bytes))
      recompressed++
    }
    options.onProgress?.((position + 1) / candidates.length)
  }
  return { bytes: await doc.save(), recompressed }
}
