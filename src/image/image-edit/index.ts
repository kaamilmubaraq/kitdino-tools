/**
 * image-edit: pure logic for resize, crop, rotate/flip and metadata removal.
 *
 * Modes: `resize`, `crop`, `rotate`, `strip`. The browser work is in `web.ts`; the byte-level
 * metadata remover is in `strip.ts` and runs anywhere, including Node.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import type { ImageFormat } from '../shared/formats'
import {
  centeredRectForRatio,
  clampRect,
  fitInside,
  type Rect,
  rotatedBounds,
  type Size,
  wholePixels,
} from '../shared/geometry'

export * from './strip'

// ---------------------------------------------------------------------------------------------
// Output format
// ---------------------------------------------------------------------------------------------

/** Formats an edited picture can be saved as. */
export type EditFormat = 'jpeg' | 'png' | 'webp' | 'avif' | 'bmp'

/** Settings every edit shares: how to save the result. */
export interface EditOutput {
  /** `same` keeps the input format where we can write it (HEIC becomes JPG, GIF and SVG become PNG). */
  format?: 'same' | EditFormat
  /** 0 to 1 for JPG, WebP and AVIF. Default high. */
  quality?: number
  /** Colour behind transparency when saving as JPG or BMP. `#rrggbb`, default white. */
  background?: string
}

export const editFormatFor = (
  input: ImageFormat | undefined,
  requested: 'same' | EditFormat = 'same',
): EditFormat => {
  if (requested !== 'same') return requested
  switch (input) {
    case 'jpeg':
    case 'png':
    case 'webp':
    case 'avif':
    case 'bmp':
      return input
    case 'heic':
      return 'jpeg'
    default:
      return 'png'
  }
}

// ---------------------------------------------------------------------------------------------
// Resize
// ---------------------------------------------------------------------------------------------

export interface ResizePreset {
  id: string
  label: string
  width: number
  height: number
}

/** Common sizes people resize to. */
export const RESIZE_PRESETS: readonly ResizePreset[] = [
  { id: 'instagram-square', label: 'Instagram post (square)', width: 1080, height: 1080 },
  { id: 'instagram-portrait', label: 'Instagram post (portrait)', width: 1080, height: 1350 },
  { id: 'story', label: 'Story / Reel / TikTok', width: 1080, height: 1920 },
  { id: 'youtube-thumbnail', label: 'YouTube thumbnail', width: 1280, height: 720 },
  { id: 'open-graph', label: 'Link preview (Open Graph)', width: 1200, height: 630 },
  { id: 'x-header', label: 'X (Twitter) header', width: 1500, height: 500 },
  { id: 'linkedin-banner', label: 'LinkedIn banner', width: 1584, height: 396 },
  { id: 'full-hd', label: 'Full HD', width: 1920, height: 1080 },
  { id: 'hd', label: 'HD', width: 1280, height: 720 },
  { id: 'avatar', label: 'Profile picture', width: 400, height: 400 },
]

export interface ResizeOptions extends RunOptions, EditOutput {
  /** Target width in pixels. */
  width?: number
  /** Target height in pixels. */
  height?: number
  /** Scale by a percentage instead (100 is the same size). */
  percent?: number
  /** Use the size of a preset from `RESIZE_PRESETS`. */
  preset?: string
  /**
   * What to do when width and height are both given:
   * `inside` keeps the ratio and fits inside the box (default), `cover` fills the box and crops the
   * overflow, `stretch` forces the exact size.
   * A preset defaults to `cover`.
   */
  fit?: 'inside' | 'cover' | 'stretch'
  /** Allow making the picture bigger than the original. Default true. */
  allowUpscale?: boolean
}

export interface ResizePlan {
  /** Size of the result. */
  size: Size
  /** Part of the original to use, when `cover` has to crop. */
  crop?: Rect
}

const positive = (value: number | undefined, label: string) => {
  if (value === undefined) return undefined
  if (!Number.isFinite(value) || value <= 0)
    throw new ToolError(`The ${label} must be more than zero.`, 'resize-invalid')
  return value
}

/** Works out the output size (and crop) for a resize request. */
export const planResize = (source: Size, options: ResizeOptions): ResizePlan => {
  const preset = options.preset
    ? RESIZE_PRESETS.find((candidate) => candidate.id === options.preset)
    : undefined
  if (options.preset && !preset) throw new ToolError('We do not know that size preset.', 'resize-preset')
  const upscale = options.allowUpscale ?? true

  const percent = positive(options.percent, 'percentage')
  if (percent !== undefined && !preset && options.width === undefined && options.height === undefined) {
    if (percent > 1000)
      throw new ToolError('Scaling above 1000% is too much. Try a smaller number.', 'resize-percent')
    const factor = upscale ? percent / 100 : Math.min(1, percent / 100)
    return {
      size: { width: wholePixels(source.width * factor), height: wholePixels(source.height * factor) },
    }
  }

  const width = positive(preset?.width ?? options.width, 'width')
  const height = positive(preset?.height ?? options.height, 'height')
  if (width === undefined && height === undefined) {
    throw new ToolError('Enter a width, a height or a percentage.', 'resize-empty')
  }

  if (width !== undefined && height !== undefined) {
    const fit = options.fit ?? (preset ? 'cover' : 'inside')
    if (fit === 'stretch') return { size: { width: wholePixels(width), height: wholePixels(height) } }
    if (fit === 'inside') return { size: fitInside(source, { width, height }, upscale) }
    const crop = centeredRectForRatio(source, width / height)
    const reduce = upscale ? 1 : Math.min(1, crop.width / width)
    return { size: { width: wholePixels(width * reduce), height: wholePixels(height * reduce) }, crop }
  }
  return { size: fitInside(source, { width, height } as { width?: number; height?: number }, upscale) }
}

// ---------------------------------------------------------------------------------------------
// Crop
// ---------------------------------------------------------------------------------------------

/** `16:9` or `1.5` as a number (width divided by height). */
export const parseRatio = (value: string | number): number => {
  if (typeof value === 'number') {
    if (value > 0 && Number.isFinite(value)) return value
  } else {
    const match = /^\s*(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)\s*$/.exec(value)
    if (match && Number(match[1]) > 0 && Number(match[2]) > 0) return Number(match[1]) / Number(match[2])
  }
  throw new ToolError('Enter a ratio like 16:9.', 'crop-ratio')
}

export const CROP_RATIOS = ['1:1', '4:3', '3:4', '3:2', '2:3', '16:9', '9:16', '4:5', '5:4', '21:9'] as const

export interface PassportPreset {
  id: string
  label: string
  widthMm: number
  heightMm: number
}

/** Photo sizes for common passports and IDs. Always check the rules of the office that issues yours. */
export const PASSPORT_PRESETS: readonly PassportPreset[] = [
  { id: 'us', label: 'USA passport and visa (2 x 2 in)', widthMm: 51, heightMm: 51 },
  { id: 'india', label: 'India passport (2 x 2 in)', widthMm: 51, heightMm: 51 },
  { id: 'uk', label: 'UK passport (35 x 45 mm)', widthMm: 35, heightMm: 45 },
  { id: 'eu', label: 'EU / Schengen passport and ID (35 x 45 mm)', widthMm: 35, heightMm: 45 },
  { id: 'australia', label: 'Australia passport (35 x 45 mm)', widthMm: 35, heightMm: 45 },
  { id: 'canada', label: 'Canada passport (50 x 70 mm)', widthMm: 50, heightMm: 70 },
  { id: 'china', label: 'China passport (33 x 48 mm)', widthMm: 33, heightMm: 48 },
]

/** Pixel size of a passport photo when printed at a resolution (300 DPI by default). */
export const passportPixels = (preset: PassportPreset, dpi = 300): Size => ({
  width: wholePixels((preset.widthMm / 25.4) * dpi),
  height: wholePixels((preset.heightMm / 25.4) * dpi),
})

export interface CropOptions extends RunOptions, EditOutput {
  /** An exact area, in pixels of the original. */
  rect?: Rect
  /** Or: the biggest centred area with this ratio (`16:9`, or a number). */
  ratio?: string | number
  /** Or: the ratio of a passport preset from `PASSPORT_PRESETS`. */
  passport?: string
  /** With `passport`: also scale the result to the print size at this DPI (for example 300). */
  passportDpi?: number
  /**
   * With `ratio` or `passport`: where the crop sits along the one side that has room, from 0 (start)
   * to 1 (end). Default 0.5, centred.
   */
  position?: number
}

export interface CropPlan {
  rect: Rect
  /** Scale the result to this size, when asked for. */
  size?: Size
}

/** Slides a centred crop along the side that has spare room. `position` is 0 to 1; undefined keeps it centred. */
const shiftAlongFreeSide = (rect: Rect, source: Size, position: number | undefined): Rect => {
  if (position === undefined || !Number.isFinite(position)) return rect
  const at = Math.min(1, Math.max(0, position))
  return {
    ...rect,
    x: Math.round((source.width - rect.width) * at),
    y: Math.round((source.height - rect.height) * at),
  }
}

/** Works out which part of the picture to keep. */
export const planCrop = (source: Size, options: CropOptions): CropPlan => {
  if (options.rect) {
    const { rect } = options
    if (
      ![rect.x, rect.y, rect.width, rect.height].every(Number.isFinite) ||
      rect.width < 1 ||
      rect.height < 1
    ) {
      throw new ToolError('Choose an area to crop.', 'crop-rect')
    }
    if (rect.x >= source.width || rect.y >= source.height) {
      throw new ToolError('The crop area is outside the picture.', 'crop-rect')
    }
    return { rect: clampRect(rect, source) }
  }
  if (options.passport) {
    const preset = PASSPORT_PRESETS.find((candidate) => candidate.id === options.passport)
    if (!preset) throw new ToolError('We do not know that passport size.', 'crop-passport')
    const rect = shiftAlongFreeSide(
      centeredRectForRatio(source, preset.widthMm / preset.heightMm),
      source,
      options.position,
    )
    return options.passportDpi ? { rect, size: passportPixels(preset, options.passportDpi) } : { rect }
  }
  if (options.ratio !== undefined) {
    return {
      rect: shiftAlongFreeSide(
        centeredRectForRatio(source, parseRatio(options.ratio)),
        source,
        options.position,
      ),
    }
  }
  throw new ToolError('Choose an area or a ratio to crop to.', 'crop-empty')
}

// ---------------------------------------------------------------------------------------------
// Rotate and flip
// ---------------------------------------------------------------------------------------------

export interface TransformOptions extends RunOptions, EditOutput {
  /** Degrees clockwise. Any angle: 90, 180, 270 stay sharp; other angles add background corners. */
  rotate?: number
  flipX?: boolean
  flipY?: boolean
}

/** Turns any angle into 0 up to (not including) 360. */
export const normalizeAngle = (degrees: number): number => ((degrees % 360) + 360) % 360

export interface TransformPlan {
  angle: number
  flipX: boolean
  flipY: boolean
  size: Size
  /** True when the angle is not a multiple of 90, so the corners need a background colour. */
  hasCorners: boolean
}

export const planTransform = (source: Size, options: TransformOptions): TransformPlan => {
  const rotate = options.rotate ?? 0
  if (!Number.isFinite(rotate))
    throw new ToolError('Enter the angle as a number of degrees.', 'rotate-invalid')
  const angle = normalizeAngle(rotate)
  if (angle === 0 && !options.flipX && !options.flipY) {
    throw new ToolError('Choose a rotation or a flip first.', 'rotate-empty')
  }
  return {
    angle,
    flipX: options.flipX ?? false,
    flipY: options.flipY ?? false,
    size: rotatedBounds(source, angle),
    hasCorners: angle % 90 !== 0,
  }
}

// ---------------------------------------------------------------------------------------------
// Metadata removal (the byte-level part is in strip.ts)
// ---------------------------------------------------------------------------------------------

export interface StripImageOptions extends RunOptions {
  /**
   * `lossless` edits the file bytes and keeps the exact pixels (JPG, PNG, WebP only).
   * `reencode` redraws the picture, which removes everything but changes the file (any format).
   * `auto` (default) is lossless when possible.
   */
  method?: 'auto' | 'lossless' | 'reencode'
  /** Keep the colour profile. Default true. */
  keepColorProfile?: boolean
  /** Keep the rotation so portrait photos stay upright. Default true. */
  keepOrientation?: boolean
}

export interface EditResult {
  blob: Blob
  /** Suggested file name for the download. */
  name: string
  width: number
  height: number
  format: EditFormat
  bytesBefore: number
  bytesAfter: number
}

export interface StripImageResult extends EditResult {
  /** What was cut out, in plain words. Empty when the file had no metadata. */
  removed: string[]
  method: 'lossless' | 'reencode'
}
