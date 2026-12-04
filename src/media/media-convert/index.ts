/**
 * media-convert: pure options for changing a video or sound file into another format.
 *
 * The mode is the format you convert to (`mp4`, `webm`, `m4a`, `wav`...), or `mute` to drop the sound from a video.
 * Video formats keep picture and sound; audio formats keep only the sound, which is how "extract audio" works.
 * The browser work is in `web.ts`.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import { isMediaFormatId, MEDIA_FORMATS, type MediaFormatId } from '../shared/formats'
import type { QualityLevel } from '../shared/web'

export type ConvertMode = MediaFormatId | 'mute'

/** Reads the mode a page passes in. Unknown modes become MP4. */
export const parseConvertMode = (
  mode: string | undefined,
): { format: MediaFormatId; removeAudio: boolean } => {
  if (mode === 'mute') return { format: 'mp4', removeAudio: true }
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

export interface ConvertOptions extends RunOptions {
  /** The format to write. Default `mp4`. */
  format?: MediaFormatId
  /** Default `high`. */
  quality?: ConvertQuality
  /** Shrink video so the short side is at most this many pixels. 0 or empty keeps the size. */
  maxShortSide?: number
  /** Keep the picture but drop the sound. */
  removeAudio?: boolean
}

export interface ResolvedConvertOptions {
  format: MediaFormatId
  quality: ConvertQuality
  maxShortSide: number
  removeAudio: boolean
}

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
  return {
    format,
    quality: options.quality ?? 'high',
    maxShortSide: Math.floor(maxShortSide),
    removeAudio: options.removeAudio ?? false,
  }
}

export interface ConvertResult {
  blob: Blob
  name: string
  format: MediaFormatId
  bytesBefore: number
  bytesAfter: number
}
