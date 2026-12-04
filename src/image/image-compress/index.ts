/**
 * image-compress: pure logic for shrinking pictures: presets, the target-size search, naming.
 *
 * Two modes: `quality` (pick a quality, see the size) and `target-size` (pick a size, we find the
 * best quality that fits, like "under 100 KB"). The browser work is in `web.ts`.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import { type ImageFormat, normalizeQuality, parseHexColor, renameForFormat } from '../shared/formats'

export type CompressMode = 'quality' | 'target-size'

/** Formats the compressor can write. */
export type CompressFormat = 'jpeg' | 'png' | 'webp' | 'avif'

/** Quality presets, from 0 to 1. */
export const COMPRESS_PRESETS = { high: 0.85, balanced: 0.75, small: 0.6, smallest: 0.45 } as const
export type CompressPreset = keyof typeof COMPRESS_PRESETS

export interface CompressOptions extends RunOptions {
  /** Default `quality`. */
  mode?: CompressMode
  /** A preset name, or 0 to 1 (also 1 to 100). Default `balanced`. Used in `quality` mode. */
  quality?: number | CompressPreset
  /** Wanted file size in bytes, for `target-size` mode. */
  targetBytes?: number
  /** `same` keeps the format. Default `same`. */
  format?: 'same' | CompressFormat
  /** Shrink so neither side is longer than this many pixels. Never enlarges. */
  maxSide?: number
  /** Colour behind transparency when the result is a JPG. `#rrggbb`, default white. */
  background?: string
  /** JPG to JPG only: keep the camera, date, location and colour profile. Default false. */
  keepMetadata?: boolean
}

export interface ResolvedCompressOptions {
  mode: CompressMode
  quality: number
  targetBytes: number | undefined
  format: 'same' | CompressFormat
  maxSide: number | undefined
  background: string
}

export const resolveCompressOptions = (options: CompressOptions): ResolvedCompressOptions => {
  const mode = options.mode ?? 'quality'
  if (mode === 'target-size' && !(options.targetBytes !== undefined && options.targetBytes >= 1024)) {
    throw new ToolError('Enter a target size of at least 1 KB.', 'compress-target')
  }
  const background = options.background ?? '#ffffff'
  if (!parseHexColor(background)) {
    throw new ToolError('The background colour must look like #ffffff.', 'compress-background')
  }
  if (options.maxSide !== undefined && !(options.maxSide >= 1)) {
    throw new ToolError('The longest side must be at least 1 pixel.', 'compress-max-side')
  }
  const quality =
    typeof options.quality === 'string'
      ? COMPRESS_PRESETS[options.quality]
      : normalizeQuality(options.quality, COMPRESS_PRESETS.balanced)
  return {
    mode,
    quality,
    targetBytes: options.targetBytes,
    format: options.format ?? 'same',
    maxSide: options.maxSide,
    background,
  }
}

/** Picks the output format: the input's own, unless the caller chose one. */
export const outputFormatFor = (
  input: ImageFormat | undefined,
  requested: 'same' | CompressFormat,
): CompressFormat => {
  if (requested !== 'same') return requested
  switch (input) {
    case 'jpeg':
    case 'png':
    case 'webp':
    case 'avif':
      return input
    case 'heic':
    case 'bmp':
    case 'ico':
      return 'jpeg'
    case 'svg':
      return 'png'
    default:
      throw new ToolError(
        'GIF files may be animated, so we keep them as they are. Choose WebP or PNG to compress the first frame.',
        'compress-format',
      )
  }
}

/** How much smaller, from 0 (no saving) to 1 (empty). Negative when the file grew. */
export const savedFraction = (before: number, after: number) => (before <= 0 ? 0 : (before - after) / before)

export const compressedName = (name: string, format: CompressFormat) =>
  renameForFormat(name, format, '-compressed')

export * from '../shared/quality-search'
