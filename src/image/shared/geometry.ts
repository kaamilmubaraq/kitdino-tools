/** Size and position maths shared by the image engines. Pure numbers, no DOM. */

import { ToolError } from '../../shared/errors'

export interface Size {
  width: number
  height: number
}

export interface Rect extends Size {
  x: number
  y: number
}

/** Largest picture the browser can safely draw: about 100 megapixels, 16384 px on a side. */
export const MAX_SIDE = 16384
export const MAX_PIXELS = 100_000_000

/** Rounds to whole pixels, never below 1. */
export const wholePixels = (value: number) => Math.max(1, Math.round(value))

/** Throws a friendly error when a size is zero, not a number, or too big to render. */
export const assertRenderable = ({ width, height }: Size) => {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) {
    throw new ToolError('The size must be at least 1 x 1 pixel.', 'size-invalid')
  }
  if (width > MAX_SIDE || height > MAX_SIDE || width * height > MAX_PIXELS) {
    throw new ToolError(
      `That is too large for a browser tab (limit ${MAX_SIDE} px on a side, 100 megapixels). Try a smaller size.`,
      'size-too-large',
    )
  }
}

/** Scales `source` to fit inside `box` and keeps the ratio. Leaves small images alone unless `upscale`. */
export const fitInside = (source: Size, box: { width?: number; height?: number }, upscale = false): Size => {
  const widthRatio = box.width ? box.width / source.width : Number.POSITIVE_INFINITY
  const heightRatio = box.height ? box.height / source.height : Number.POSITIVE_INFINITY
  let ratio = Math.min(widthRatio, heightRatio)
  if (!Number.isFinite(ratio)) return { ...source }
  if (!upscale) ratio = Math.min(ratio, 1)
  return { width: wholePixels(source.width * ratio), height: wholePixels(source.height * ratio) }
}

/** The biggest centred rectangle of the given ratio (`width / height`) that fits inside `source`. */
export const centeredRectForRatio = (source: Size, ratio: number): Rect => {
  if (!(ratio > 0)) throw new ToolError('The crop ratio must be above zero.', 'crop-ratio')
  let width = source.width
  let height = width / ratio
  if (height > source.height) {
    height = source.height
    width = height * ratio
  }
  width = wholePixels(width)
  height = wholePixels(height)
  return {
    x: Math.round((source.width - width) / 2),
    y: Math.round((source.height - height) / 2),
    width,
    height,
  }
}

/** Pulls a rectangle back inside the picture and rounds it to whole pixels. */
export const clampRect = (rect: Rect, source: Size): Rect => {
  const x = Math.min(Math.max(0, Math.round(rect.x)), source.width - 1)
  const y = Math.min(Math.max(0, Math.round(rect.y)), source.height - 1)
  return {
    x,
    y,
    width: Math.min(wholePixels(rect.width), source.width - x),
    height: Math.min(wholePixels(rect.height), source.height - y),
  }
}

/** The box that holds a picture turned by any angle in degrees. */
export const rotatedBounds = (source: Size, degrees: number): Size => {
  const radians = (degrees * Math.PI) / 180
  const cos = Math.abs(Math.cos(radians))
  const sin = Math.abs(Math.sin(radians))
  // Round the tiny float noise away first so 90 degrees gives exactly width and height swapped.
  const clean = (value: number) => Math.round(value * 1e6) / 1e6
  return {
    width: wholePixels(clean(source.width * cos + source.height * sin)),
    height: wholePixels(clean(source.width * sin + source.height * cos)),
  }
}
