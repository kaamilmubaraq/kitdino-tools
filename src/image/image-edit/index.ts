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
  /** JPG, WebP or AVIF only: stay under this many bytes by finding the best quality that fits. */
  targetBytes?: number
  /** JPG to JPG only: keep the camera, date, location and colour profile. Default false. */
  keepMetadata?: boolean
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
  /** Make the longest side this long and keep the ratio. */
  maxSide?: number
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

  const maxSide = positive(options.maxSide, 'longest side')
  if (maxSide !== undefined && !preset && options.width === undefined && options.height === undefined) {
    return { size: fitInside(source, { width: maxSide, height: maxSide }, upscale) }
  }

  const width = positive(preset?.width ?? options.width, 'width')
  const height = positive(preset?.height ?? options.height, 'height')
  if (width === undefined && height === undefined) {
    throw new ToolError('Enter a width, a height, a longest side or a percentage.', 'resize-empty')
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
  /** Scale the result to this size. With `rect` and `passport`, the passport print size is used. */
  size?: Size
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
  const preset = options.passport
    ? PASSPORT_PRESETS.find((candidate) => candidate.id === options.passport)
    : undefined
  if (options.passport && !preset) throw new ToolError('We do not know that passport size.', 'crop-passport')
  const printSize = preset && options.passportDpi ? passportPixels(preset, options.passportDpi) : undefined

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
    const size = options.size ?? printSize
    return { rect: clampRect(rect, source), ...(size && { size }) }
  }
  if (preset) {
    const rect = shiftAlongFreeSide(
      centeredRectForRatio(source, preset.widthMm / preset.heightMm),
      source,
      options.position,
    )
    return printSize ? { rect, size: printSize } : { rect }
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
// Watermark
// ---------------------------------------------------------------------------------------------

export const WATERMARK_POSITIONS = [
  'top-left',
  'top-center',
  'top-right',
  'middle-left',
  'center',
  'middle-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
] as const
export type WatermarkPosition = (typeof WATERMARK_POSITIONS)[number]

export interface Point {
  x: number
  y: number
}

/** The most marks one picture gets. A tiny mark in a repeating pattern would otherwise make thousands. */
export const MAX_WATERMARK_TILES = 400

export interface WatermarkOptions extends RunOptions, EditOutput {
  /** Words to print. Needs this or `image`. */
  text?: string
  /** A logo or stamp to place on the picture. Used instead of `text` when both are given. */
  image?: Blob
  /** Size of the mark in percent of the picture's shorter side: the height of the text, the width of the logo. */
  size?: number
  /** 0 (invisible) to 1 (solid). Default 0.5. */
  opacity?: number
  /** Colour of the text, `#rrggbb`. Default white. */
  color?: string
  /** Where a single mark goes. Default bottom right. */
  position?: WatermarkPosition
  /** Repeat the mark across the whole picture instead of placing one. */
  tile?: boolean
  /** Turn the mark, in degrees clockwise. A repeating pattern turns as a whole. Default 0, or -30 when tiled. */
  angle?: number
  /** Space between a single mark and the edge, in percent of the shorter side. Default 3. */
  margin?: number
}

export interface WatermarkPlan {
  /** Degrees clockwise. */
  angle: number
  /**
   * Where each mark's centre goes, measured from the picture's centre in the turned frame:
   * draw by moving to the picture's centre, turning by `angle`, then moving by each point.
   */
  centers: Point[]
}

const turn = (point: Point, degrees: number): Point => {
  const radians = (degrees * Math.PI) / 180
  const cos = Math.cos(radians)
  const sin = Math.sin(radians)
  return { x: point.x * cos - point.y * sin, y: point.x * sin + point.y * cos }
}

/** Top-left corner of a mark on the nine-position grid, `margin` pixels in from the edges. */
export const placeWatermark = (
  source: Size,
  mark: Size,
  position: WatermarkPosition,
  margin: number,
): Point => {
  const [row, column] = position === 'center' ? ['middle', 'center'] : position.split('-')
  const x =
    column === 'left'
      ? margin
      : column === 'right'
        ? source.width - mark.width - margin
        : (source.width - mark.width) / 2
  const y =
    row === 'top'
      ? margin
      : row === 'bottom'
        ? source.height - mark.height - margin
        : (source.height - mark.height) / 2
  return { x, y }
}

/** Works out where marks go and how they are turned. Positions are the same for text and for logos. */
export const planWatermark = (source: Size, mark: Size, options: WatermarkOptions): WatermarkPlan => {
  const angle = options.angle ?? (options.tile ? -30 : 0)
  if (!Number.isFinite(angle))
    throw new ToolError('Enter the angle as a number of degrees.', 'watermark-angle')
  const short = Math.min(source.width, source.height)

  if (!options.tile) {
    const margin = (short * (options.margin ?? 3)) / 100
    const corner = placeWatermark(source, mark, options.position ?? 'bottom-right', margin)
    const center = {
      x: corner.x + mark.width / 2 - source.width / 2,
      y: corner.y + mark.height / 2 - source.height / 2,
    }
    // Turning a single mark happens around its own centre, so undo the turn of the frame for its position.
    return { angle, centers: [turn(center, -angle)] }
  }

  const stepX = mark.width * 2
  const stepY = mark.height * 2.5
  const reach = Math.hypot(source.width, source.height) / 2 + Math.hypot(mark.width, mark.height) / 2
  const rows = Math.ceil(reach / stepY)
  const columns = Math.ceil(reach / stepX)
  const centers: Point[] = []
  for (let row = -rows; row <= rows; row++) {
    // Every other row shifts by half a step so the pattern does not look like a grid.
    const shift = Math.abs(row) % 2 ? stepX / 2 : 0
    for (let column = -columns; column <= columns; column++) {
      const point = { x: column * stepX + shift, y: row * stepY }
      if (Math.hypot(point.x, point.y) <= reach) centers.push(point)
    }
  }
  if (centers.length > MAX_WATERMARK_TILES) {
    throw new ToolError(
      'The mark is too small to repeat across this picture. Make it bigger.',
      'watermark-tiles',
    )
  }
  return { angle, centers }
}

/** Checks what to draw and with which settings, with messages a person can act on. */
export const resolveWatermark = (options: WatermarkOptions) => {
  const text = options.image ? '' : (options.text?.trim() ?? '')
  if (!text && !options.image) {
    throw new ToolError('Type the watermark text or choose a logo first.', 'watermark-empty')
  }
  const size = options.size ?? (text ? 8 : 25)
  if (!(size >= 1 && size <= 100))
    throw new ToolError('The size must be between 1 and 100 percent.', 'watermark-size')
  const opacity = options.opacity ?? 0.5
  if (!(opacity >= 0 && opacity <= 1))
    throw new ToolError('Opacity must be between 0 and 1.', 'watermark-opacity')
  return { text, size, opacity, color: options.color ?? '#ffffff' }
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
