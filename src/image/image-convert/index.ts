/**
 * image-convert: options and naming for turning a picture into another format.
 *
 * Pure logic only. The browser work (decode, draw, encode) is in `web.ts`.
 * Each entry page opens one mode, and the mode is the format you convert TO:
 * `heic-to-jpg` and `png-to-jpg` both open mode `jpeg`.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import {
  type ImageFormat,
  normalizeQuality,
  parseHexColor,
  renameForFormat,
  type WritableFormat,
} from '../shared/formats'

/** Formats you can convert to. These are also the engine's modes. */
export const CONVERT_TARGETS = [
  'jpeg',
  'png',
  'webp',
  'avif',
  'bmp',
  'ico',
] as const satisfies readonly WritableFormat[]
export type ConvertTarget = (typeof CONVERT_TARGETS)[number]

/** Sizes in a Windows/browser icon by default. */
export const DEFAULT_ICO_SIZES: readonly number[] = [16, 32, 48, 256]

export interface ConvertOptions extends RunOptions {
  /** The format to convert to. */
  to: ConvertTarget
  /** 0 to 1 (or 1 to 100) for JPG, WebP and AVIF. Defaults to a high quality. */
  quality?: number
  /** Colour behind transparent areas when the target has no transparency (JPG, BMP). `#rrggbb`. Default white. */
  background?: string
  /** `smallest` trades time for smaller files with MozJPEG, libwebp, libavif and OxiPNG. Default `fast`. */
  engine?: 'fast' | 'smallest'
  /** Lossless WebP (bigger file, exact pixels). */
  lossless?: boolean
  /** Shrink so neither side is longer than this many pixels. Never enlarges. */
  maxSide?: number
  /** Sizes inside an ICO file, each 1 to 256 px. */
  icoSizes?: readonly number[]
  /** JPG, WebP or AVIF only: stay under this many bytes by finding the best quality that fits. */
  targetBytes?: number
  /** JPG to JPG only: keep the camera, date, location and colour profile. Default false. */
  keepMetadata?: boolean
}

export interface ResolvedConvertOptions {
  to: ConvertTarget
  /** 0 to 1, or undefined to use the encoder's default for the format. */
  quality: number | undefined
  background: string
  engine: 'fast' | 'smallest'
  lossless: boolean
  maxSide: number | undefined
  icoSizes: readonly number[]
  targetBytes: number | undefined
  keepMetadata: boolean
}

/** Checks the options, fills in defaults and throws a friendly `ToolError` for bad values. */
export const resolveConvertOptions = (options: ConvertOptions): ResolvedConvertOptions => {
  if (!CONVERT_TARGETS.includes(options.to)) {
    throw new ToolError(`We cannot save pictures as "${String(options.to)}".`, 'convert-target')
  }
  const background = options.background ?? '#ffffff'
  if (!parseHexColor(background)) {
    throw new ToolError('The background colour must look like #ffffff.', 'convert-background')
  }
  if (options.maxSide !== undefined && !(options.maxSide >= 1)) {
    throw new ToolError('The longest side must be at least 1 pixel.', 'convert-max-side')
  }
  const icoSizes = [...new Set(options.icoSizes ?? DEFAULT_ICO_SIZES)].sort((a, b) => a - b)
  if (icoSizes.some((size) => !Number.isInteger(size) || size < 1 || size > 256)) {
    throw new ToolError('Icon sizes must be whole numbers from 1 to 256.', 'convert-ico-sizes')
  }
  if (options.targetBytes !== undefined) {
    if (!(options.targetBytes >= 1024)) {
      throw new ToolError('Enter a target size of at least 1 KB.', 'convert-target')
    }
    if (!(['jpeg', 'webp', 'avif'] as const).includes(options.to as 'jpeg')) {
      throw new ToolError(
        'Only JPG, WebP and AVIF can aim for a size. PNG, BMP and ICO have no quality setting.',
        'convert-target-format',
      )
    }
  }
  return {
    to: options.to,
    quality: options.quality === undefined ? undefined : normalizeQuality(options.quality, 0.92),
    background,
    engine: options.engine ?? 'fast',
    lossless: options.lossless ?? false,
    maxSide: options.maxSide,
    icoSizes,
    targetBytes: options.targetBytes,
    keepMetadata: options.keepMetadata ?? false,
  }
}

/** `IMG_0042.HEIC` and `jpeg` give `IMG_0042.jpg`. */
export const convertedName = (originalName: string, to: ConvertTarget) => renameForFormat(originalName, to)

export interface ConvertResult {
  blob: Blob
  /** Suggested file name for the download. */
  name: string
  width: number
  height: number
  /** What the input really was, by its header. */
  from: ImageFormat | undefined
  to: ConvertTarget
  bytesBefore: number
  bytesAfter: number
}
