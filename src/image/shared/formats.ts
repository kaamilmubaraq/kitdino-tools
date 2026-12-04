/** Image formats the image engines read or write, and how to recognise them from raw bytes. */

export type ImageFormat = 'jpeg' | 'png' | 'webp' | 'avif' | 'gif' | 'bmp' | 'ico' | 'heic' | 'svg'

export interface FormatInfo {
  id: ImageFormat
  /** Name people use ("JPG", not "JPEG"). */
  label: string
  mime: string
  /** Extension we write, without the dot. */
  extension: string
  /** Every extension we accept for this format, with the dot. */
  extensions: readonly string[]
  /** Can the format store transparency? Formats without it get a background colour. */
  alpha: boolean
  /** Does it have a quality setting (lossy encoder)? */
  hasQuality: boolean
  /** Can the engines write it? (GIF, HEIC and SVG are read-only.) */
  writable: boolean
}

export const IMAGE_FORMATS: Readonly<Record<ImageFormat, FormatInfo>> = {
  jpeg: {
    id: 'jpeg',
    label: 'JPG',
    mime: 'image/jpeg',
    extension: 'jpg',
    extensions: ['.jpg', '.jpeg', '.jfif'],
    alpha: false,
    hasQuality: true,
    writable: true,
  },
  png: {
    id: 'png',
    label: 'PNG',
    mime: 'image/png',
    extension: 'png',
    extensions: ['.png'],
    alpha: true,
    hasQuality: false,
    writable: true,
  },
  webp: {
    id: 'webp',
    label: 'WebP',
    mime: 'image/webp',
    extension: 'webp',
    extensions: ['.webp'],
    alpha: true,
    hasQuality: true,
    writable: true,
  },
  avif: {
    id: 'avif',
    label: 'AVIF',
    mime: 'image/avif',
    extension: 'avif',
    extensions: ['.avif'],
    alpha: true,
    hasQuality: true,
    writable: true,
  },
  gif: {
    id: 'gif',
    label: 'GIF',
    mime: 'image/gif',
    extension: 'gif',
    extensions: ['.gif'],
    alpha: true,
    hasQuality: false,
    writable: false,
  },
  bmp: {
    id: 'bmp',
    label: 'BMP',
    mime: 'image/bmp',
    extension: 'bmp',
    extensions: ['.bmp', '.dib'],
    alpha: false,
    hasQuality: false,
    writable: true,
  },
  ico: {
    id: 'ico',
    label: 'ICO',
    mime: 'image/x-icon',
    extension: 'ico',
    extensions: ['.ico'],
    alpha: true,
    hasQuality: false,
    writable: true,
  },
  heic: {
    id: 'heic',
    label: 'HEIC',
    mime: 'image/heic',
    extension: 'heic',
    extensions: ['.heic', '.heif', '.hif'],
    alpha: true,
    hasQuality: false,
    writable: false,
  },
  svg: {
    id: 'svg',
    label: 'SVG',
    mime: 'image/svg+xml',
    extension: 'svg',
    extensions: ['.svg'],
    alpha: true,
    hasQuality: false,
    writable: false,
  },
}

/** Formats an engine can write. */
export type WritableFormat = 'jpeg' | 'png' | 'webp' | 'avif' | 'bmp' | 'ico'

/** Formats that carry a quality setting. */
export type LossyFormat = 'jpeg' | 'webp' | 'avif'

export const isWritable = (format: ImageFormat): format is WritableFormat => IMAGE_FORMATS[format].writable

const ascii = (bytes: Uint8Array, start: number, length: number) =>
  String.fromCharCode(...bytes.subarray(start, start + length))

/** Brands in the `ftyp` box that mean HEIF with HEVC inside (iPhone photos). */
const HEIC_BRANDS = new Set(['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'hevm', 'hevs'])

/** Looks at the first bytes of a file and says what it is. Does not trust the file name. */
export const detectFormat = (bytes: Uint8Array): ImageFormat | undefined => {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpeg'
  if (bytes.length >= 8 && ascii(bytes, 1, 3) === 'PNG' && bytes[0] === 0x89) return 'png'
  if (bytes.length >= 6 && ascii(bytes, 0, 4) === 'GIF8') return 'gif'
  if (bytes.length >= 12 && ascii(bytes, 0, 4) === 'RIFF' && ascii(bytes, 8, 4) === 'WEBP') return 'webp'
  if (bytes.length >= 4 && bytes[0] === 0 && bytes[1] === 0 && bytes[2] === 1 && bytes[3] === 0) return 'ico'
  if (bytes.length >= 18 && bytes[0] === 0x42 && bytes[1] === 0x4d) {
    const headerSize = bytes[14]! | (bytes[15]! << 8)
    if ([12, 40, 52, 56, 64, 108, 124].includes(headerSize)) return 'bmp'
  }
  if (bytes.length >= 12 && ascii(bytes, 4, 4) === 'ftyp') {
    const boxSize = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(0)
    const end = Math.min(bytes.length, Math.max(boxSize, 16))
    const brands: string[] = [ascii(bytes, 8, 4)]
    for (let at = 16; at + 4 <= end; at += 4) brands.push(ascii(bytes, at, 4))
    if (brands.some((brand) => brand === 'avif' || brand === 'avis')) return 'avif'
    if (brands.some((brand) => HEIC_BRANDS.has(brand) || brand === 'mif1' || brand === 'msf1')) return 'heic'
    return undefined
  }
  if (!bytes.subarray(0, 512).includes(0)) {
    const text = new TextDecoder().decode(bytes.subarray(0, 4096))
    if (/<svg[\s>]/i.test(text)) return 'svg'
  }
  return undefined
}

/** Maps a MIME type (`image/jpeg`) to a format. */
export const formatFromMime = (mime: string): ImageFormat | undefined => {
  const clean = mime.toLowerCase().split(';')[0]?.trim()
  if (clean === 'image/jpg' || clean === 'image/pjpeg') return 'jpeg'
  if (clean === 'image/heif' || clean === 'image/heic-sequence') return 'heic'
  if (clean === 'image/vnd.microsoft.icon') return 'ico'
  if (clean === 'image/x-ms-bmp') return 'bmp'
  return Object.values(IMAGE_FORMATS).find((info) => info.mime === clean)?.id
}

/** Maps a file name (`IMG_1.HEIC`) to a format by its extension. */
export const formatFromName = (name: string): ImageFormat | undefined => {
  const dot = name.lastIndexOf('.')
  if (dot < 0) return undefined
  const extension = name.slice(dot).toLowerCase()
  return Object.values(IMAGE_FORMATS).find((info) => info.extensions.includes(extension))?.id
}

/** `photo.HEIC` and `jpeg` give `photo.jpg`. Adds a suffix when given (`photo-small.jpg`). */
export const renameForFormat = (name: string, format: ImageFormat, suffix = ''): string => {
  const base = name.replace(/^.*[\\/]/, '')
  const dot = base.lastIndexOf('.')
  const stem = dot > 0 ? base.slice(0, dot) : base
  return `${stem || 'image'}${suffix}.${IMAGE_FORMATS[format].extension}`
}

/** Formats a byte count for people: `1.4 MB`. */
export const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB']
  let value = bytes / 1024
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit++
  }
  return `${value >= 100 ? value.toFixed(0) : value.toFixed(1)} ${units[unit]}`
}

/** Accepts 0..1 or 1..100 (a percent) and returns 0..1. Anything else becomes the fallback. */
export const normalizeQuality = (quality: number | undefined, fallback: number): number => {
  if (quality === undefined || !Number.isFinite(quality) || quality <= 0) return fallback
  return quality > 1 ? Math.min(quality, 100) / 100 : quality
}

/** Reads `#rgb` or `#rrggbb`. Returns undefined for anything else. */
export const parseHexColor = (color: string): readonly [number, number, number] | undefined => {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim())
  if (!match) return undefined
  const hex = match[1]!.length === 3 ? [...match[1]!].map((digit) => digit + digit).join('') : match[1]!
  return [0, 2, 4].map((at) => Number.parseInt(hex.slice(at, at + 2), 16)) as unknown as [
    number,
    number,
    number,
  ]
}
