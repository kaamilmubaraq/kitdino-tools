/**
 * image-meta: read the hidden data of a picture: camera, date, settings and GPS location.
 *
 * Uses `exifr` (MIT) and works anywhere JavaScript runs, including Node, because it only reads bytes.
 */

import { ToolError } from '../../shared/errors'
import { detectFormat, type ImageFormat } from '../shared/formats'

export interface MetadataRow {
  /** Readable name: `Exposure Time`. */
  label: string
  /** Readable value: `1/250`. */
  value: string
}

export interface MetadataGroup {
  /** `Camera`, `Picture`, `GPS`, `XMP`, `Colour profile` ... */
  name: string
  rows: MetadataRow[]
}

export interface GpsPosition {
  latitude: number
  longitude: number
  /** Metres above sea level. */
  altitude?: number
  /** A link that opens the spot on OpenStreetMap. Nothing is requested until a person clicks it. */
  mapUrl: string
}

export interface ImageMetadata {
  format: ImageFormat | undefined
  /** Pixel size, when the file says it. */
  width?: number
  height?: number
  make?: string
  model?: string
  lens?: string
  software?: string
  /** When the photo was taken, as an ISO date. */
  takenAt?: string
  iso?: number
  /** For example `f/1.8`. */
  aperture?: string
  /** For example `1/250 s`. */
  exposure?: string
  /** For example `26 mm`. */
  focalLength?: string
  /** 1 to 8 (1 is upright). */
  orientation?: number
  gps?: GpsPosition
  /** Everything we found, grouped, for a full table. */
  groups: MetadataGroup[]
  /** False when the file carries no camera, GPS or text metadata at all. */
  hasMetadata: boolean
}

/** The groups exifr returns when each segment is kept apart. */
export type RawBlocks = Partial<Record<string, Record<string, unknown>>>

const GROUP_NAMES: Record<string, string> = {
  ifd0: 'Camera and file',
  exif: 'Picture settings',
  gps: 'GPS',
  interop: 'Interoperability',
  jfif: 'JFIF',
  ihdr: 'PNG header',
  xmp: 'XMP',
  iptc: 'IPTC',
  icc: 'Colour profile',
}

/** Groups every file has, which say nothing about the person or the camera. */
const TECHNICAL_GROUPS = new Set([GROUP_NAMES.jfif, GROUP_NAMES.ihdr, GROUP_NAMES.icc])

/** Tags that are huge or unreadable. */
const SKIPPED = new Set([
  'MakerNote',
  'UserComment',
  'ThumbnailOffset',
  'ThumbnailLength',
  'PrintIM',
  'ComponentsConfiguration',
])

/** `ExposureTime` becomes `Exposure Time`. */
export const humanizeKey = (key: string) =>
  key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/^GPS /, 'GPS ')

/** Turns any value exifr gives into a short readable string. */
export const formatValue = (value: unknown): string => {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? '' : value.toISOString()
  if (typeof value === 'number')
    return Number.isInteger(value) ? String(value) : String(Math.round(value * 10000) / 10000)
  if (typeof value === 'string') return value.replace(/\0+$/g, '').trim().slice(0, 300)
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (value instanceof Uint8Array || ArrayBuffer.isView(value))
    return `${(value as ArrayBufferView).byteLength} bytes of data`
  if (Array.isArray(value)) return value.map(formatValue).join(', ').slice(0, 300)
  if (value && typeof value === 'object') return JSON.stringify(value).slice(0, 300)
  return ''
}

const number = (value: unknown) => (typeof value === 'number' && Number.isFinite(value) ? value : undefined)
const text = (value: unknown) => {
  const result = formatValue(value)
  return result === '' ? undefined : result
}

/** `1/250 s` for short exposures, `2 s` for long ones. */
export const formatExposure = (seconds: number): string =>
  seconds >= 1 ? `${Math.round(seconds * 10) / 10} s` : `1/${Math.round(1 / seconds)} s`

export const mapUrlFor = (latitude: number, longitude: number) =>
  `https://www.openstreetmap.org/?mlat=${latitude.toFixed(6)}&mlon=${longitude.toFixed(6)}#map=16/${latitude.toFixed(5)}/${longitude.toFixed(5)}`

/** Turns exifr's raw output into the summary and the grouped table. Pure, so it is easy to test. */
export const summarizeMetadata = (
  blocks: RawBlocks,
  extra: {
    format: ImageFormat | undefined
    gps?: { latitude: number; longitude: number } | undefined
    /** exifr returns the rotation as words in the table, so the number comes separately. */
    orientation?: number | undefined
  },
): ImageMetadata => {
  const ifd0 = blocks.ifd0 ?? {}
  const exif = blocks.exif ?? {}
  const gpsBlock = blocks.gps ?? {}
  const date = exif.DateTimeOriginal ?? exif.CreateDate ?? ifd0.ModifyDate

  const groups: MetadataGroup[] = []
  for (const [key, block] of Object.entries(blocks)) {
    if (!block) continue
    const rows = Object.entries(block)
      .filter(([name]) => !SKIPPED.has(name))
      .map(([name, value]) => ({ label: humanizeKey(name), value: formatValue(value) }))
      .filter((row) => row.value !== '')
    if (rows.length) groups.push({ name: GROUP_NAMES[key] ?? key, rows })
  }

  // People care about the camera and GPS first; file-format plumbing goes last.
  groups.sort((a, b) => Number(TECHNICAL_GROUPS.has(a.name)) - Number(TECHNICAL_GROUPS.has(b.name)))

  const exposure = number(exif.ExposureTime)
  const fNumber = number(exif.FNumber)
  const focal = number(exif.FocalLength)
  const width = number(exif.ExifImageWidth) ?? number(ifd0.ImageWidth) ?? number(blocks.ihdr?.ImageWidth)
  const height = number(exif.ExifImageHeight) ?? number(ifd0.ImageHeight) ?? number(blocks.ihdr?.ImageHeight)
  const altitude = number(gpsBlock.GPSAltitude)
  const orientation =
    extra.orientation ?? (typeof ifd0.Orientation === 'number' ? ifd0.Orientation : undefined)

  return {
    format: extra.format,
    ...(width && { width }),
    ...(height && { height }),
    ...(text(ifd0.Make) && { make: text(ifd0.Make) }),
    ...(text(ifd0.Model) && { model: text(ifd0.Model) }),
    ...(text(exif.LensModel) && { lens: text(exif.LensModel) }),
    ...(text(ifd0.Software) && { software: text(ifd0.Software) }),
    ...(date instanceof Date && !Number.isNaN(date.getTime()) && { takenAt: date.toISOString() }),
    ...(number(exif.ISO) && { iso: number(exif.ISO) }),
    ...(fNumber && { aperture: `f/${Math.round(fNumber * 10) / 10}` }),
    ...(exposure && { exposure: formatExposure(exposure) }),
    ...(focal && { focalLength: `${Math.round(focal * 10) / 10} mm` }),
    ...(orientation && { orientation }),
    ...(extra.gps && {
      gps: {
        latitude: extra.gps.latitude,
        longitude: extra.gps.longitude,
        ...(altitude !== undefined && { altitude }),
        mapUrl: mapUrlFor(extra.gps.latitude, extra.gps.longitude),
      },
    }),
    groups,
    hasMetadata: groups.some((group) => !TECHNICAL_GROUPS.has(group.name)),
  } as ImageMetadata
}

type ExifrModule = typeof import('exifr')

/** Reads camera, date, settings and GPS from a picture file (JPG, PNG, WebP, HEIC, AVIF, TIFF). */
export const readMetadata = async (file: Blob | Uint8Array): Promise<ImageMetadata> => {
  const bytes = file instanceof Uint8Array ? file : new Uint8Array(await file.arrayBuffer())
  const format = detectFormat(bytes)
  if (!format) throw new ToolError('This file does not look like a picture.', 'meta-not-image')

  const loaded = (await import('exifr')) as ExifrModule & { default?: ExifrModule }
  const exifr: ExifrModule = loaded.default ?? loaded

  let blocks: RawBlocks
  let gps: { latitude: number; longitude: number } | undefined
  let orientation: number | undefined
  try {
    blocks = ((await exifr.parse(bytes, {
      tiff: true,
      exif: true,
      gps: true,
      interop: false,
      ifd1: false,
      xmp: true,
      icc: true,
      iptc: true,
      jfif: true,
      ihdr: true,
      makerNote: false,
      userComment: false,
      mergeOutput: false,
      translateKeys: true,
      translateValues: true,
      reviveValues: true,
    })) ?? {}) as RawBlocks
    gps = await exifr.gps(bytes).catch(() => undefined)
    orientation = await exifr.orientation(bytes).catch(() => undefined)
  } catch (error) {
    throw new ToolError(
      'We could not read the hidden data of this file. It may be damaged.',
      'meta-unreadable',
      {
        cause: error,
      },
    )
  }
  const position = gps && Number.isFinite(gps.latitude) && Number.isFinite(gps.longitude) ? gps : undefined
  return summarizeMetadata(blocks, { format, gps: position, orientation })
}
