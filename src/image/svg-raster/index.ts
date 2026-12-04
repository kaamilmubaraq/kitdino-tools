/**
 * svg-raster: turn an SVG into a PNG, JPG or WebP at any size.
 *
 * Modes (the format you get): `png`, `jpeg`, `webp`. This file holds the pure parts: reading the SVG's
 * size, making sure browsers can draw it, and planning the output size. `web.ts` does the drawing.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import { assertRenderable, fitInside, type Rect, type Size, wholePixels } from '../shared/geometry'

export const SVG_RASTER_TARGETS = ['png', 'jpeg', 'webp'] as const
export type SvgRasterTarget = (typeof SVG_RASTER_TARGETS)[number]

export interface SvgRasterOptions extends RunOptions {
  /** The format to save as. Default `png`. */
  to?: SvgRasterTarget
  /** Multiply the SVG's own size: 2 makes it twice as big. Default 1. */
  scale?: number
  /** Output width in pixels (the height follows the SVG's ratio unless `height` is also set). */
  width?: number
  /** Output height in pixels. */
  height?: number
  /** Background colour `#rrggbb`. PNG and WebP are transparent when left out; JPG defaults to white. */
  background?: string
  /** 0 to 1 for JPG and WebP. Default 0.92. */
  quality?: number
}

/** CSS units to pixels (96 per inch). Percentages and unknown units give no size. */
const UNIT_TO_PX: Record<string, number> = {
  '': 1,
  px: 1,
  pt: 96 / 72,
  pc: 16,
  mm: 96 / 25.4,
  cm: 96 / 2.54,
  in: 96,
  em: 16,
  ex: 8,
}

const rootTag = (svg: string) => /<svg\b[^>]*>/i.exec(svg)?.[0]

const attribute = (tag: string, name: string): string | undefined =>
  new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i')
    .exec(tag)
    ?.slice(1)
    .find((part) => part !== undefined)

const toPixels = (value: string | undefined): number | undefined => {
  const match = /^\s*([0-9]*\.?[0-9]+(?:e[+-]?\d+)?)\s*([a-z%]*)\s*$/i.exec(value ?? '')
  if (!match) return undefined
  const factor = UNIT_TO_PX[match[2]!.toLowerCase()]
  const pixels = factor === undefined ? undefined : Number(match[1]) * factor
  return pixels !== undefined && pixels > 0 ? pixels : undefined
}

/** The SVG's own size in pixels, from `width`/`height`, or else from its `viewBox`. */
export const parseSvgSize = (svg: string): Size | undefined => {
  const tag = rootTag(svg)
  if (!tag) return undefined
  const width = toPixels(attribute(tag, 'width'))
  const height = toPixels(attribute(tag, 'height'))
  const box = attribute(tag, 'viewBox')
    ?.trim()
    .split(/[\s,]+/)
    .map(Number)
  const viewWidth = box && box.length === 4 && box[2]! > 0 ? box[2]! : undefined
  const viewHeight = box && box.length === 4 && box[3]! > 0 ? box[3]! : undefined

  if (width && height) return { width, height }
  if (width && viewWidth && viewHeight) return { width, height: (width * viewHeight) / viewWidth }
  if (height && viewWidth && viewHeight) return { width: (height * viewWidth) / viewHeight, height }
  if (viewWidth && viewHeight) return { width: viewWidth, height: viewHeight }
  return undefined
}

/**
 * Makes sure the root tag has an `xmlns` and a pixel `width` and `height`. Firefox will not draw an SVG
 * without a size, and every browser needs the namespace when the SVG is loaded as an image.
 */
export const ensureSvgSize = (svg: string, size: Size): string => {
  const tag = rootTag(svg)
  if (!tag) throw new ToolError('This does not look like an SVG file.', 'svg-invalid')
  let fixed = tag.replace(/\s(?:width|height)\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
  const selfClosing = fixed.endsWith('/>')
  fixed = fixed.slice(0, selfClosing ? -2 : -1).trimEnd()
  if (!/\sxmlns\s*=/.test(fixed)) fixed += ' xmlns="http://www.w3.org/2000/svg"'
  fixed += ` width="${size.width}" height="${size.height}"${selfClosing ? '/>' : '>'}`
  return svg.replace(tag, () => fixed)
}

export interface SvgRasterPlan {
  /** Size of the picture file. */
  size: Size
  /** Where the SVG is drawn inside it (all of it, unless both width and height were given). */
  draw: Rect
}

/** Works out the output size from the SVG's own size and the options. */
export const planSvgRaster = (svgSize: Size | undefined, options: SvgRasterOptions): SvgRasterPlan => {
  const { scale, width, height } = options
  for (const [label, value] of [
    ['scale', scale],
    ['width', width],
    ['height', height],
  ] as const) {
    if (value !== undefined && !(Number.isFinite(value) && value > 0)) {
      throw new ToolError(`The ${label} must be more than zero.`, 'svg-size')
    }
  }
  if (!svgSize && width === undefined && height === undefined) {
    throw new ToolError('This SVG does not say how big it is. Enter a width in pixels.', 'svg-no-size')
  }
  const natural = svgSize ?? { width: width ?? height ?? 1, height: height ?? width ?? 1 }

  let size: Size
  if (width !== undefined && height !== undefined)
    size = { width: wholePixels(width), height: wholePixels(height) }
  else if (width !== undefined)
    size = { width: wholePixels(width), height: wholePixels((width * natural.height) / natural.width) }
  else if (height !== undefined)
    size = { width: wholePixels((height * natural.width) / natural.height), height: wholePixels(height) }
  else
    size = {
      width: wholePixels(natural.width * (scale ?? 1)),
      height: wholePixels(natural.height * (scale ?? 1)),
    }

  assertRenderable(size)
  const fitted = fitInside(natural, size, true)
  return {
    size,
    draw: {
      x: Math.round((size.width - fitted.width) / 2),
      y: Math.round((size.height - fitted.height) / 2),
      ...fitted,
    },
  }
}

export interface SvgRasterResult {
  blob: Blob
  /** Suggested file name for the download. */
  name: string
  width: number
  height: number
  format: SvgRasterTarget
  bytesAfter: number
}
