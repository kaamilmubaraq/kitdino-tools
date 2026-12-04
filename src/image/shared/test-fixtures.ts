/**
 * Tiny hand-built image files for tests: JPEG, PNG and WebP shells with EXIF, XMP and friends.
 * They are not viewable pictures, but their structure is real, which is all the byte-level code reads.
 */

const TYPE_SIZE: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8 }

export interface TiffEntry {
  tag: number
  /** 2 ASCII, 3 SHORT, 4 LONG, 5 RATIONAL */
  type: 2 | 3 | 4 | 5
  /** A string for ASCII, numbers otherwise (a RATIONAL takes two numbers: numerator, denominator). */
  value: string | readonly number[]
}

const encodeValue = (entry: TiffEntry): { bytes: number[]; count: number } => {
  const bytes: number[] = []
  const push = (size: number, number: number) => {
    for (let shift = (size - 1) * 8; shift >= 0; shift -= 8) bytes.push((number >>> shift) & 0xff)
  }
  if (typeof entry.value === 'string') {
    for (const char of entry.value) bytes.push(char.charCodeAt(0))
    bytes.push(0)
    return { bytes, count: bytes.length }
  }
  const size = TYPE_SIZE[entry.type]! / (entry.type === 5 ? 2 : 1)
  for (const number of entry.value) push(size, number)
  return { bytes, count: entry.value.length / (entry.type === 5 ? 2 : 1) }
}

/** Builds a big-endian TIFF block with a first directory and an optional GPS directory (tag 0x8825). */
export const buildTiff = (ifd0: readonly TiffEntry[], gps: readonly TiffEntry[] = []): Uint8Array => {
  const all = gps.length ? [...ifd0, { tag: 0x8825, type: 4 as const, value: [0] }] : [...ifd0]
  const directorySize = (entries: readonly unknown[]) => 2 + entries.length * 12 + 4
  const gpsStart = 8 + directorySize(all)
  const dataStart = gpsStart + (gps.length ? directorySize(gps) : 0)
  const data: number[] = []
  const out: number[] = [0x4d, 0x4d, 0, 0x2a, 0, 0, 0, 8]
  const u16 = (n: number) => out.push((n >> 8) & 0xff, n & 0xff)
  const u32 = (n: number) => out.push((n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff)

  const writeDirectory = (entries: readonly TiffEntry[]) => {
    u16(entries.length)
    for (const entry of entries) {
      const pointsToGps = entry.tag === 0x8825
      const { bytes, count } = pointsToGps ? { bytes: [], count: 1 } : encodeValue(entry)
      u16(entry.tag)
      u16(entry.type)
      u32(count)
      if (pointsToGps) u32(gpsStart)
      else if (bytes.length <= 4) out.push(...bytes, ...new Array(4 - bytes.length).fill(0))
      else {
        u32(dataStart + data.length)
        data.push(...bytes)
      }
    }
    u32(0) // no next directory
  }

  writeDirectory([...all].sort((a, b) => a.tag - b.tag))
  if (gps.length) writeDirectory([...gps].sort((a, b) => a.tag - b.tag))
  return Uint8Array.from([...out, ...data])
}

const ascii = (text: string) => Uint8Array.from([...text].map((char) => char.charCodeAt(0)))

export const concatBytes = (...parts: readonly Uint8Array[]) => {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0))
  let at = 0
  for (const part of parts) {
    out.set(part, at)
    at += part.length
  }
  return out
}

/** A JPEG segment: marker, length, payload. */
export const jpegSegment = (marker: number, payload: Uint8Array) =>
  concatBytes(Uint8Array.of(0xff, marker, (payload.length + 2) >> 8, (payload.length + 2) & 0xff), payload)

export const exifSegment = (tiff: Uint8Array) => jpegSegment(0xe1, concatBytes(ascii('Exif\0\0'), tiff))
export const xmpSegment = () => jpegSegment(0xe1, ascii('http://ns.adobe.com/xap/1.0/\0<x:xmpmeta/>'))
export const iccSegment = () => jpegSegment(0xe2, ascii('ICC_PROFILE\0\u0001\u0001profile-bytes'))

/** A JPEG made of the given segments, followed by a short scan with byte stuffing, then the end marker. */
export const buildJpeg = (segments: readonly Uint8Array[], trailing = new Uint8Array()) =>
  concatBytes(
    Uint8Array.of(0xff, 0xd8),
    jpegSegment(0xe0, ascii('JFIF\0\u0001\u0001\0\0\u0001\0\u0001\0\0')),
    ...segments,
    jpegSegment(0xdb, new Uint8Array(65)),
    jpegSegment(0xda, Uint8Array.of(1, 1, 0, 0, 63, 0)),
    Uint8Array.of(0x12, 0xff, 0x00, 0x34, 0xff, 0xd0, 0x56), // stuffed 0xFF and a restart marker are NOT ends
    Uint8Array.of(0xff, 0xd9),
    trailing,
  )

/** EXIF with camera make, rotation and (optionally) a GPS position given in degrees. */
export const buildExif = (options: {
  make?: string
  orientation?: number
  gps?: { latitude: number; longitude: number }
}) => {
  const ifd0: TiffEntry[] = []
  if (options.make) ifd0.push({ tag: 0x010f, type: 2, value: options.make })
  if (options.orientation) ifd0.push({ tag: 0x0112, type: 3, value: [options.orientation] })
  const dms = (degrees: number) => {
    const whole = Math.floor(Math.abs(degrees))
    const minutes = Math.floor((Math.abs(degrees) - whole) * 60)
    const seconds = Math.round(((Math.abs(degrees) - whole) * 60 - minutes) * 60 * 100)
    return [whole, 1, minutes, 1, seconds, 100]
  }
  const gps: TiffEntry[] = options.gps
    ? [
        { tag: 1, type: 2, value: options.gps.latitude >= 0 ? 'N' : 'S' },
        { tag: 2, type: 5, value: dms(options.gps.latitude) },
        { tag: 3, type: 2, value: options.gps.longitude >= 0 ? 'E' : 'W' },
        { tag: 4, type: 5, value: dms(options.gps.longitude) },
      ]
    : []
  return buildTiff(ifd0, gps)
}

const pngChunk = (type: string, data: Uint8Array) => {
  const length = Uint8Array.of(
    data.length >>> 24,
    (data.length >>> 16) & 0xff,
    (data.length >>> 8) & 0xff,
    data.length & 0xff,
  )
  return concatBytes(length, ascii(type), data, new Uint8Array(4)) // checksum left empty: our code never reads it
}

/** A PNG shell made of the given extra chunks between the header and the end. */
export const buildPng = (extra: readonly { type: string; data: Uint8Array }[]) =>
  concatBytes(
    Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a),
    pngChunk('IHDR', Uint8Array.of(0, 0, 0, 2, 0, 0, 0, 2, 8, 6, 0, 0, 0)),
    ...extra.map((chunk) => pngChunk(chunk.type, chunk.data)),
    pngChunk('IDAT', Uint8Array.of(1, 2, 3, 4)),
    pngChunk('IEND', new Uint8Array()),
  )

const webpChunk = (type: string, data: Uint8Array) => {
  const size = Uint8Array.of(data.length & 0xff, (data.length >> 8) & 0xff, (data.length >> 16) & 0xff, 0)
  return concatBytes(ascii(type), size, data, data.length % 2 ? Uint8Array.of(0) : new Uint8Array())
}

/** A WebP shell with an extended header, optional EXIF and XMP chunks, and a picture chunk. */
export const buildWebp = (options: { exif?: Uint8Array; xmp?: boolean }) => {
  const flags = (options.exif ? 0x08 : 0) | (options.xmp ? 0x04 : 0)
  const chunks = [
    webpChunk('VP8X', Uint8Array.of(flags, 0, 0, 0, 1, 0, 0, 1, 0, 0)),
    webpChunk('VP8L', Uint8Array.of(0x2f, 1, 2, 3, 4)),
    ...(options.exif ? [webpChunk('EXIF', options.exif)] : []),
    ...(options.xmp ? [webpChunk('XMP ', ascii('<x:xmpmeta/>'))] : []),
  ]
  const body = concatBytes(ascii('WEBP'), ...chunks)
  const size = Uint8Array.of(body.length & 0xff, (body.length >> 8) & 0xff, (body.length >> 16) & 0xff, 0)
  return concatBytes(ascii('RIFF'), size, body)
}
