/**
 * media-convert: pure options for changing a video or sound file into another format.
 *
 * The mode is the format you convert to (`mp4`, `webm`, `m4a`, `wav`...), or `mute` to drop the sound from a video.
 * Video formats keep picture and sound; audio formats keep only the sound, which is how "extract audio" works.
 * The browser work is in `web.ts`.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import { assertSpeed, volumeToGain } from '../shared/audio'
import { fitShortestSide } from '../shared/bitrate'
import { isMediaFormatId, MEDIA_FORMATS, type MediaFormatId } from '../shared/formats'
import type { QualityLevel } from '../shared/web'

/** The extra tools a page can open this engine on. Each one opens its group of options and starts with a useful value. */
export const CONVERT_FOCUS = ['rotate', 'crop', 'resize', 'speed', 'volume', 'normalize', 'mono'] as const
export type ConvertFocus = (typeof CONVERT_FOCUS)[number]

export type ConvertMode = MediaFormatId | 'mute' | ConvertFocus

const isFocus = (mode: string | undefined): mode is ConvertFocus =>
  CONVERT_FOCUS.includes(mode as ConvertFocus)

/** Reads the mode a page passes in. Unknown modes become MP4. */
export const parseConvertMode = (
  mode: string | undefined,
): { format: MediaFormatId; removeAudio: boolean; focus?: ConvertFocus } => {
  if (mode === 'mute') return { format: 'mp4', removeAudio: true }
  if (isFocus(mode)) return { format: 'mp4', removeAudio: false, focus: mode }
  return { format: isMediaFormatId(mode) ? mode : 'mp4', removeAudio: false }
}

/** Only matters when the picture or sound has to be encoded again. A matching file is copied untouched. */
export type ConvertQuality = 'high' | 'balanced' | 'small'

export const CONVERT_QUALITY: Readonly<Record<ConvertQuality, QualityLevel>> = {
  high: 'high',
  balanced: 'medium',
  small: 'low',
}

/** Tallest picture to write, as the short side in pixels (720 means 720p). `original` keeps the size. */
export const HEIGHT_CHOICES = [0, 1080, 720, 480] as const

/** Shapes a video can be cropped to (the biggest centred area of that shape). */
export const CROP_RATIOS = ['1:1', '9:16', '16:9', '4:5', '4:3'] as const
export type CropRatio = (typeof CROP_RATIOS)[number]

export const ROTATIONS = [0, 90, 180, 270] as const
export type Rotation = (typeof ROTATIONS)[number]

/** Frame rate limits offered in the UI. 0 keeps the original. */
export const FRAME_RATE_CHOICES = [0, 30, 24, 15] as const

export interface CropBox {
  left: number
  top: number
  width: number
  height: number
}

const evenDown = (value: number) => Math.floor(value / 2) * 2
const evenSize = (value: number) => Math.max(2, evenDown(value))

/**
 * The biggest centred area of a picture with the shape `ratio`. Sizes and offsets are even, because
 * video codecs store colour for pairs of pixels.
 */
export const planCrop = (width: number, height: number, ratio: CropRatio): CropBox => {
  const [w, h] = ratio.split(':').map(Number) as [number, number]
  const wide = width / height > w / h
  const cropWidth = evenSize(wide ? (height * w) / h : width)
  const cropHeight = evenSize(wide ? height : (width * h) / w)
  return {
    left: evenDown((width - cropWidth) / 2),
    top: evenDown((height - cropHeight) / 2),
    width: Math.min(cropWidth, width),
    height: Math.min(cropHeight, height),
  }
}

/** The frame rate to ask the encoder for: only when the source is faster than the limit. 0 means no limit. */
export const planFrameRate = (source: number | undefined, limit: number): number | undefined =>
  limit > 0 && (source === undefined || source > limit + 0.5) ? limit : undefined

export interface VideoPlan {
  rotate: Rotation
  flip: boolean
  crop?: CropBox
  /** The size to write, when it differs from what rotating and cropping leave. */
  size?: { width: number; height: number }
}

/**
 * Works out what to do to a picture of `width` x `height` (as displayed): turn, flip, crop, then shrink.
 * That is the order Mediabunny applies them in, so the crop is cut from the turned picture.
 */
export const planVideo = (
  width: number,
  height: number,
  options: Pick<ResolvedConvertOptions, 'rotate' | 'flip' | 'crop' | 'maxShortSide'>,
): VideoPlan => {
  const sideways = options.rotate % 180 !== 0
  const turned = sideways ? { width: height, height: width } : { width, height }
  const crop = options.crop ? planCrop(turned.width, turned.height, options.crop) : undefined
  const kept = crop ?? turned
  const small =
    options.maxShortSide > 0 && Math.min(kept.width, kept.height) > options.maxShortSide
      ? fitShortestSide(kept.width, kept.height, options.maxShortSide)
      : undefined
  return {
    rotate: options.rotate,
    flip: options.flip,
    ...(crop && { crop }),
    ...(small && { size: small }),
  }
}

export interface ConvertOptions extends RunOptions {
  /** The format to write. Default `mp4`. */
  format?: MediaFormatId
  /** Default `high`. */
  quality?: ConvertQuality
  /** Shrink video so the short side is at most this many pixels. 0 or empty keeps the size. */
  maxShortSide?: number
  /** Keep the picture but drop the sound. */
  removeAudio?: boolean
  /** Extra clockwise turn of the picture. Default 0. */
  rotate?: Rotation
  /** Mirror the picture left to right. */
  flip?: boolean
  /** Cut the biggest centred area of this shape. */
  crop?: CropRatio
  /** Most frames per second to write (30, 24, 15). 0 or empty keeps the original. */
  maxFrameRate?: number
  /** Play faster or slower, 0.5 to 4. Picture and sound change together, so the pitch moves too. Default 1. */
  speed?: number
  /** Sound volume in percent, 0 to 300. Default 100. */
  volume?: number
  /** Raise or lower the sound so its loudest part reaches about -1 dB. Runs before `volume`. */
  normalize?: boolean
  /** Mix the sound down to one channel. */
  mono?: boolean
}

export interface ResolvedConvertOptions {
  format: MediaFormatId
  quality: ConvertQuality
  maxShortSide: number
  removeAudio: boolean
  rotate: Rotation
  flip: boolean
  crop: CropRatio | undefined
  maxFrameRate: number
  speed: number
  /** Volume as a multiplier (1 is unchanged). */
  gain: number
  normalize: boolean
  mono: boolean
}

/** True when the sound has to pass through our code, so it is encoded again. */
export const changesSound = (options: ResolvedConvertOptions): boolean =>
  options.speed !== 1 || options.gain !== 1 || options.normalize

export const resolveConvertOptions = (options: ConvertOptions): ResolvedConvertOptions => {
  const format = options.format ?? 'mp4'
  if (!isMediaFormatId(format)) throw new ToolError('Pick a format to convert to.', 'convert-format')
  const maxShortSide = options.maxShortSide ?? 0
  if (!(maxShortSide >= 0) || !Number.isFinite(maxShortSide)) {
    throw new ToolError('The picture size must be a number of pixels, such as 720.', 'convert-size')
  }
  if (options.removeAudio && MEDIA_FORMATS[format].kind === 'audio') {
    throw new ToolError('Removing the sound only works when you save a video.', 'convert-mute-audio')
  }
  const rotate = options.rotate ?? 0
  if (!ROTATIONS.includes(rotate))
    throw new ToolError('Turn the picture by 90, 180 or 270 degrees.', 'convert-rotate')
  if (options.crop !== undefined && !CROP_RATIOS.includes(options.crop)) {
    throw new ToolError('Pick a crop shape from the list.', 'convert-crop')
  }
  const maxFrameRate = options.maxFrameRate ?? 0
  if (!(maxFrameRate >= 0) || !Number.isFinite(maxFrameRate)) {
    throw new ToolError('The frame rate must be a number such as 30.', 'convert-frame-rate')
  }
  const speed = options.speed ?? 1
  assertSpeed(speed)
  const kind = MEDIA_FORMATS[format].kind
  if (kind === 'audio' && (rotate !== 0 || options.flip || options.crop)) {
    throw new ToolError(
      'Turning, flipping and cropping only work when you save a video.',
      'convert-picture-audio',
    )
  }
  return {
    format,
    quality: options.quality ?? 'high',
    maxShortSide: Math.floor(maxShortSide),
    removeAudio: options.removeAudio ?? false,
    rotate,
    flip: options.flip ?? false,
    crop: options.crop,
    maxFrameRate,
    speed,
    gain: volumeToGain(options.volume ?? 100),
    normalize: options.normalize ?? false,
    mono: options.mono ?? false,
  }
}

/** The word added to the saved file's name, so `holiday.mov` becomes `holiday-rotated.mp4`. Empty for a plain conversion. */
export const resultSuffix = (options: ResolvedConvertOptions): string => {
  if (options.removeAudio) return 'muted'
  if (options.rotate) return 'rotated'
  if (options.flip) return 'flipped'
  if (options.crop) return 'cropped'
  if (options.speed !== 1) return `${options.speed}x`
  if (options.normalize) return 'normalized'
  if (options.gain !== 1) return 'volume'
  if (options.mono) return 'mono'
  return ''
}

export interface ConvertResult {
  blob: Blob
  name: string
  format: MediaFormatId
  bytesBefore: number
  bytesAfter: number
}
