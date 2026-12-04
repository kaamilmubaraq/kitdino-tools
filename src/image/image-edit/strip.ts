/**
 * Byte-level metadata removal. Cuts EXIF (camera, date, GPS location), XMP, IPTC and comments out of
 * a JPG, PNG or WebP file WITHOUT re-encoding, so the picture stays bit-for-bit the same quality.
 *
 * JPEG keeps its colour profile and, by default, a tiny EXIF block holding only the rotation, so photos
 * taken in portrait do not turn sideways.
 */

import { ToolError } from '../../shared/errors'
import { detectFormat, type ImageFormat } from '../shared/formats'

export interface StripOptions {
  /** Keep the embedded colour profile (ICC). Default true: removing it can change how colours look. */
  keepColorProfile?: boolean
  /** JPEG only: keep a tiny EXIF block with just the rotation. Default true. */
  keepOrientation?: boolean
}

export interface StripResult {
  bytes: Uint8Array
  format: ImageFormat
  /** What was cut out, in plain words: `Camera details (EXIF)`, `GPS location`, ... */
  removed: string[]
}

export const REMOVED = {
  exif: 'Camera details (EXIF)',
  gps: 'GPS location',
  xmp: 'XMP data',
  iptc: 'IPTC / Photoshop data',
  comment: 'Comments',
  text: 'Text notes',
  time: 'Edit time',
  profile: 'Colour profile',
  other: 'Other embedded data',
} as const

const u16 = (bytes: Uint8Array, at: number) => (bytes[at]! << 8) | bytes[at + 1]!
const u32 = (bytes: Uint8Array, at: number) =>
  ((bytes[at]! << 24) | (bytes[at + 1]! << 16) | (bytes[at + 2]! << 8) | bytes[at + 3]!) >>> 0
const text = (bytes: Uint8Array, start: number, length: number) =>
  String.fromCharCode(...bytes.subarray(start, start + length))
const concat = (parts: readonly Uint8Array[]) => {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0))
  let at = 0
  for (const part of parts) {
    out.set(part, at)
    at += part.length
  }
  return out
}

// ---------------------------------------------------------------------------------------------
// TIFF (the structure inside EXIF)
// ---------------------------------------------------------------------------------------------

/** Finds a tag in the first directory (IFD0) of a TIFF block and returns its raw 4-byte value field offset. */
const findTiffTag = (
  tiff: Uint8Array,
  tag: number,
): { valueAt: number; type: number; littleEndian: boolean } | undefined => {
  if (tiff.length < 8) return undefined
  const littleEndian = tiff[0] === 0x49 && tiff[1] === 0x49
  if (!littleEndian && !(tiff[0] === 0x4d && tiff[1] === 0x4d)) return undefined
  const view = new DataView(tiff.buffer, tiff.byteOffset, tiff.byteLength)
  const directory = view.getUint32(4, littleEndian)
  if (directory + 2 > tiff.length) return undefined
  const count = view.getUint16(directory, littleEndian)
  for (let index = 0; index < count; index++) {
    const entry = directory + 2 + index * 12
    if (entry + 12 > tiff.length) return undefined
    if (view.getUint16(entry, littleEndian) === tag) {
      return { valueAt: entry + 8, type: view.getUint16(entry + 2, littleEndian), littleEndian }
    }
  }
  return undefined
}

/** Reads the rotation (1 to 8) from the TIFF block of an EXIF segment. 1 means upright. */
export const readOrientation = (tiff: Uint8Array): number | undefined => {
  const found = findTiffTag(tiff, 0x0112)
  if (found?.type !== 3) return undefined
  const view = new DataView(tiff.buffer, tiff.byteOffset, tiff.byteLength)
  const value = view.getUint16(found.valueAt, found.littleEndian)
  return value >= 1 && value <= 8 ? value : undefined
}

/** Does this TIFF block point to a GPS section? */
export const hasGpsData = (tiff: Uint8Array): boolean => findTiffTag(tiff, 0x8825) !== undefined

/** A JPEG APP1 segment that holds nothing but the rotation. 34 bytes. */
export const buildOrientationSegment = (orientation: number): Uint8Array => {
  const segment = new Uint8Array(36)
  const view = new DataView(segment.buffer)
  segment[0] = 0xff
  segment[1] = 0xe1
  view.setUint16(2, 34) // length, counted from here
  segment.set([0x45, 0x78, 0x69, 0x66, 0, 0], 4) // "Exif\0\0"
  segment.set([0x4d, 0x4d, 0, 0x2a], 10) // big-endian TIFF header
  view.setUint32(14, 8) // first directory starts right after the header
  view.setUint16(18, 1) // one entry
  view.setUint16(20, 0x0112) // Orientation
  view.setUint16(22, 3) // type SHORT
  view.setUint32(24, 1) // count
  view.setUint16(28, orientation) // value, left-aligned in the 4-byte field
  return segment
}

// ---------------------------------------------------------------------------------------------
// JPEG
// ---------------------------------------------------------------------------------------------

const stripJpeg = (bytes: Uint8Array, options: Required<StripOptions>): StripResult => {
  const removed = new Set<string>()
  const kept: Uint8Array[] = []
  let orientation: number | undefined
  let afterApp0 = 0 // index in `kept` where a new EXIF block may go
  let position = 2

  const invalid = () => new ToolError('This JPG file is damaged, so we could not clean it.', 'jpeg-invalid')

  while (position < bytes.length) {
    if (bytes[position] !== 0xff) throw invalid()
    let marker = bytes[position + 1]!
    while (marker === 0xff) marker = bytes[++position + 1]!
    if (marker === 0xd9) {
      kept.push(bytes.subarray(position, position + 2)) // end of image; anything after it is dropped
      position += 2
      break
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      kept.push(bytes.subarray(position, position + 2))
      position += 2
      continue
    }
    const length = u16(bytes, position + 2)
    if (length < 2 || position + 2 + length > bytes.length) throw invalid()
    const segment = bytes.subarray(position, position + 2 + length)
    const body = segment.subarray(4)

    if (marker === 0xe1 && text(body, 0, 6) === 'Exif\0\0') {
      removed.add(REMOVED.exif)
      const tiff = body.subarray(6)
      orientation ??= readOrientation(tiff)
      if (hasGpsData(tiff)) removed.add(REMOVED.gps)
    } else if (marker === 0xe1) {
      removed.add(REMOVED.xmp)
    } else if (marker === 0xed) {
      removed.add(REMOVED.iptc)
    } else if (marker === 0xfe) {
      removed.add(REMOVED.comment)
    } else if (marker === 0xe2 && text(body, 0, 11) === 'ICC_PROFILE') {
      if (options.keepColorProfile) kept.push(segment)
      else removed.add(REMOVED.profile)
    } else if (marker >= 0xe2 && marker <= 0xef && marker !== 0xee) {
      removed.add(REMOVED.other) // APP2 to APP15 except Adobe's APP14, which holds colour settings
    } else {
      kept.push(segment)
      if (marker === 0xe0) afterApp0 = kept.length
    }
    position += 2 + length

    if (marker === 0xda) {
      // Start of scan: copy the compressed picture data up to the next real marker.
      let end = position
      while (end + 1 < bytes.length) {
        if (bytes[end] === 0xff) {
          const next = bytes[end + 1]!
          if (next === 0x00 || (next >= 0xd0 && next <= 0xd7)) {
            end += 2
            continue
          }
          if (next === 0xff) {
            end++
            continue
          }
          break
        }
        end++
      }
      kept.push(bytes.subarray(position, end))
      position = end
    }
  }

  if (options.keepOrientation && orientation !== undefined && orientation > 1) {
    kept.splice(afterApp0, 0, buildOrientationSegment(orientation))
  }
  return { bytes: concat([bytes.subarray(0, 2), ...kept]), format: 'jpeg', removed: [...removed] }
}

// ---------------------------------------------------------------------------------------------
// PNG
// ---------------------------------------------------------------------------------------------

const stripPng = (bytes: Uint8Array, options: Required<StripOptions>): StripResult => {
  const removed = new Set<string>()
  const kept: Uint8Array[] = [bytes.subarray(0, 8)]
  let position = 8
  let sawEnd = false
  const damaged = () => new ToolError('This PNG file is damaged, so we could not clean it.', 'png-invalid')
  while (position + 12 <= bytes.length) {
    const length = u32(bytes, position)
    const type = text(bytes, position + 4, 4)
    const end = position + 12 + length
    if (end > bytes.length) throw damaged()
    const chunk = bytes.subarray(position, end)
    const data = chunk.subarray(8, 8 + length)

    if (type === 'eXIf') {
      removed.add(REMOVED.exif)
      if (hasGpsData(data)) removed.add(REMOVED.gps)
    } else if (type === 'iTXt' && text(data, 0, 17) === 'XML:com.adobe.xmp') {
      removed.add(REMOVED.xmp)
    } else if (type === 'tEXt' || type === 'zTXt' || type === 'iTXt') {
      removed.add(REMOVED.text)
    } else if (type === 'tIME') {
      removed.add(REMOVED.time)
    } else if (type === 'iCCP' && !options.keepColorProfile) {
      removed.add(REMOVED.profile)
    } else {
      kept.push(chunk)
    }
    position = end
    if (type === 'IEND') {
      sawEnd = true
      break
    }
  }
  if (!sawEnd) throw damaged()
  return { bytes: concat(kept), format: 'png', removed: [...removed] }
}

// ---------------------------------------------------------------------------------------------
// WebP
// ---------------------------------------------------------------------------------------------

const stripWebp = (bytes: Uint8Array, options: Required<StripOptions>): StripResult => {
  const removed = new Set<string>()
  const kept: Uint8Array[] = []
  let position = 12
  while (position + 8 <= bytes.length) {
    const type = text(bytes, position, 4)
    const size =
      bytes[position + 4]! |
      (bytes[position + 5]! << 8) |
      (bytes[position + 6]! << 16) |
      (bytes[position + 7]! << 24)
    const end = position + 8 + size + (size % 2)
    if (size < 0 || end > bytes.length + 1)
      throw new ToolError('This WebP file is damaged, so we could not clean it.', 'webp-invalid')
    const chunk = bytes.slice(position, Math.min(end, bytes.length))

    if (type === 'EXIF') {
      removed.add(REMOVED.exif)
      if (hasGpsData(chunk.subarray(8, 8 + size).subarray(text(chunk, 8, 6) === 'Exif\0\0' ? 6 : 0)))
        removed.add(REMOVED.gps)
    } else if (type === 'XMP ') {
      removed.add(REMOVED.xmp)
    } else if (type === 'ICCP' && !options.keepColorProfile) {
      removed.add(REMOVED.profile)
    } else {
      kept.push(chunk)
    }
    position = end
  }

  // The extended header lists which metadata is present: clear the bits for what we removed.
  const header = kept.find((chunk) => text(chunk, 0, 4) === 'VP8X')
  if (header) {
    if (removed.has(REMOVED.exif)) header[8]! &= ~0x08
    if (removed.has(REMOVED.xmp)) header[8]! &= ~0x04
    if (removed.has(REMOVED.profile)) header[8]! &= ~0x20
  }

  const body = concat(kept)
  const out = new Uint8Array(12 + body.length)
  out.set(bytes.subarray(0, 12))
  out.set(body, 12)
  new DataView(out.buffer).setUint32(4, out.length - 8, true)
  return { bytes: out, format: 'webp', removed: [...removed] }
}

// ---------------------------------------------------------------------------------------------

/** Formats we can clean without re-encoding. */
export const LOSSLESS_STRIP_FORMATS: readonly ImageFormat[] = ['jpeg', 'png', 'webp']

/**
 * Removes metadata from a JPG, PNG or WebP file without touching the picture data.
 * Throws a `ToolError` with code `strip-unsupported` for other formats: re-encode those instead.
 */
export const stripMetadata = (bytes: Uint8Array, options: StripOptions = {}): StripResult => {
  const settings: Required<StripOptions> = {
    keepColorProfile: options.keepColorProfile ?? true,
    keepOrientation: options.keepOrientation ?? true,
  }
  const format = detectFormat(bytes)
  if (format === 'jpeg') return stripJpeg(bytes, settings)
  if (format === 'png') return stripPng(bytes, settings)
  if (format === 'webp') return stripWebp(bytes, settings)
  throw new ToolError(
    'We can only clean JPG, PNG and WebP files without re-saving them.',
    'strip-unsupported',
  )
}
