/**
 * media-compress: pure options for making a video smaller.
 *
 * Modes: `quality` (pick a preset, see the size) and `target-size` (pick a size, like 25 MB, and we aim under it).
 * Page modes `size-10`, `size-25`... open `target-size` with that many megabytes filled in.
 * The browser work is in `web.ts`.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import type { MediaFormatId } from '../shared/formats'
import type { QualityLevel } from '../shared/web'

export type CompressMode = 'quality' | 'target-size'

/** Presets: how good the picture is, and how big it may stay (short side in pixels, 0 keeps the size). */
export const COMPRESS_PRESETS = {
  high: { quality: 'high', maxShortSide: 0, audio: 'medium' },
  balanced: { quality: 'medium', maxShortSide: 1080, audio: 'medium' },
  small: { quality: 'low', maxShortSide: 720, audio: 'low' },
  smallest: { quality: 'very-low', maxShortSide: 480, audio: 'low' },
} as const satisfies Record<string, { quality: QualityLevel; maxShortSide: number; audio: QualityLevel }>
export type CompressPreset = keyof typeof COMPRESS_PRESETS

/** The containers we write when compressing. MP4 plays everywhere; WebM is smaller for the web. */
export type CompressFormat = Extract<MediaFormatId, 'mp4' | 'webm'>

export interface CompressOptions extends RunOptions {
  /** Default `quality`. */
  mode?: CompressMode
  /** Default `balanced`. Used in `quality` mode. */
  preset?: CompressPreset
  /** Size to stay under, in bytes. Needed in `target-size` mode. */
  targetBytes?: number
  /** Default `mp4`. */
  format?: CompressFormat
  /** Most frames per second to keep (30, 24, 15). 0 or empty keeps the original. Fewer frames mean a smaller file. */
  maxFrameRate?: number
}

export interface ResolvedCompressOptions {
  mode: CompressMode
  preset: CompressPreset
  targetBytes: number | undefined
  format: CompressFormat
  maxFrameRate: number
}

export const MIN_TARGET_BYTES = 200 * 1000

export const resolveCompressOptions = (options: CompressOptions): ResolvedCompressOptions => {
  const mode = options.mode ?? 'quality'
  if (
    mode === 'target-size' &&
    !(options.targetBytes !== undefined && options.targetBytes >= MIN_TARGET_BYTES)
  ) {
    throw new ToolError('Enter a target size of at least 0.2 MB.', 'compress-target')
  }
  const preset = options.preset ?? 'balanced'
  if (!(preset in COMPRESS_PRESETS)) throw new ToolError('Pick a quality preset.', 'compress-preset')
  const maxFrameRate = options.maxFrameRate ?? 0
  if (!(maxFrameRate >= 0) || !Number.isFinite(maxFrameRate)) {
    throw new ToolError('The frame rate must be a number such as 30.', 'compress-frame-rate')
  }
  return { mode, preset, targetBytes: options.targetBytes, format: options.format ?? 'mp4', maxFrameRate }
}

/** Reads the page mode: `quality`, `target-size` or `size-25` (25 MB). Returns the megabytes to start with. */
export const parseCompressMode = (mode: string | undefined): { mode: CompressMode; megabytes: number } => {
  const size = /^size-(\d{1,4})$/.exec(mode ?? '')
  if (size) return { mode: 'target-size', megabytes: Number(size[1]) }
  return { mode: mode === 'target-size' ? 'target-size' : 'quality', megabytes: 25 }
}

export interface CompressResult {
  blob: Blob
  name: string
  format: CompressFormat
  width: number | undefined
  height: number | undefined
  bytesBefore: number
  bytesAfter: number
  /** True when compressing made the file bigger, so the original is returned untouched. */
  keptOriginal: boolean
  /** In `target-size` mode: false when the result is still above the target. */
  reachedTarget: boolean
}

const QUALITY_STEP = { 'very-low': 0, low: 0.25, medium: 0.5, high: 0.75, 'very-high': 1 } as const

/** The bitrate multiplier Mediabunny applies to a quality level, so our estimate matches what it writes. */
const bitrateFactor = (quality: QualityLevel) => 0.3 * Math.exp(2.5538 * QUALITY_STEP[quality])

/** The AAC rates that MP4 audio is rounded to. */
const AAC_RATES = [96_000, 128_000, 160_000, 192_000]

export interface CompressEstimateInput {
  duration: number
  width: number
  height: number
  hasAudio: boolean
  /** Size of the original file. The estimate never goes above it, because we keep the original in that case. */
  bytes: number
  preset: CompressPreset
  format?: CompressFormat
}

/** About how many bytes a preset will write, for showing "~12 MB" before the person starts. Returns a whole number. */
export const estimateCompressedBytes = (input: CompressEstimateInput): number => {
  const preset = COMPRESS_PRESETS[input.preset]
  const shortSide = Math.min(input.width, input.height)
  const shrink =
    preset.maxShortSide > 0 && shortSide > preset.maxShortSide ? preset.maxShortSide / shortSide : 1
  const pixels = input.width * shrink * (input.height * shrink)
  // Mediabunny's video bitrate: 3 Mbit/s at 1080p, scaled by the picture size, the codec and the quality level.
  const webm = input.format === 'webm'
  const video =
    3_000_000 * (pixels / (1920 * 1080)) ** 0.95 * (webm ? 0.6 : 1) * bitrateFactor(preset.quality)
  const audioRate = (webm ? 64_000 : 128_000) * bitrateFactor(preset.audio)
  const nearestAac = AAC_RATES.reduce((a, b) => (Math.abs(b - audioRate) < Math.abs(a - audioRate) ? b : a))
  const audio = input.hasAudio ? (webm ? audioRate : nearestAac) : 0
  const estimate = Math.round(((video + audio) * Math.max(input.duration, 0)) / 8)
  return Math.min(estimate, input.bytes)
}
