/**
 * svg-raster in the browser. Needs a page (it draws through an `<img>` element), not a Web Worker.
 *
 * SVGs loaded as images cannot run scripts or fetch other files, so a hostile SVG is harmless here.
 * Text uses the fonts installed on the device.
 */

import { ToolError } from '../../shared/errors'
import { parseHexColor, renameForFormat } from '../shared/formats'
import { type Rect, type Size, wholePixels } from '../shared/geometry'
import { context2d, createCanvas, encodeCanvas } from '../shared/web'
import {
  ensureSvgSize,
  parseSvgSize,
  planSvgRaster,
  type SvgRasterOptions,
  type SvgRasterResult,
} from './index'

const loadSvgImage = async (svg: string): Promise<HTMLImageElement> => {
  if (typeof Image === 'undefined' || typeof URL === 'undefined') {
    throw new ToolError(
      'SVG pictures can only be drawn on the page, not in a background worker.',
      'svg-needs-page',
    )
  }
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    return image
  } catch (error) {
    throw new ToolError(
      'This SVG could not be drawn. The file may be damaged or not a real SVG.',
      'svg-invalid',
      {
        cause: error,
      },
    )
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Draws SVG text onto a canvas of `size`, with the picture placed in the `draw` rectangle. */
const drawSvg = async (svg: string, size: Size, draw: Rect = { x: 0, y: 0, ...size }) => {
  const image = await loadSvgImage(ensureSvgSize(svg, parseSvgSize(svg) ?? size))
  const canvas = createCanvas(size)
  context2d(canvas).drawImage(image, draw.x, draw.y, draw.width, draw.height)
  return canvas
}

/** SVGs opened as pictures are drawn at least this big on the long side, so later resizing stays sharp. */
const MIN_BITMAP_SIDE = 1024

/** Used by the shared decoder to open an SVG file as a picture. */
export const loadSvgBitmap = async (svg: string): Promise<ImageBitmap> => {
  const natural = parseSvgSize(svg) ?? { width: 512, height: 512 }
  const grow = Math.max(1, MIN_BITMAP_SIDE / Math.max(natural.width, natural.height))
  const size = { width: wholePixels(natural.width * grow), height: wholePixels(natural.height * grow) }
  return createImageBitmap(await drawSvg(svg, size))
}

/** Turns SVG text (or an SVG file) into a PNG, JPG or WebP at the size you choose. */
export const rasterizeSvg = async (
  input: string | Blob | File,
  options: SvgRasterOptions = {},
): Promise<SvgRasterResult> => {
  const svg = typeof input === 'string' ? input : await input.text()
  const format = options.to ?? 'png'
  const background = options.background ?? (format === 'jpeg' ? '#ffffff' : undefined)
  if (background && !parseHexColor(background)) {
    throw new ToolError('The background colour must look like #ffffff.', 'svg-background')
  }
  options.signal?.throwIfAborted()

  const plan = planSvgRaster(parseSvgSize(svg), options)
  const canvas = await drawWithBackground(svg, plan, background)
  options.signal?.throwIfAborted()
  const blob = await encodeCanvas(canvas, {
    format,
    ...(options.quality !== undefined && { quality: options.quality }),
  })
  return {
    blob,
    name: renameForFormat(typeof input === 'string' || !('name' in input) ? 'image.svg' : input.name, format),
    width: plan.size.width,
    height: plan.size.height,
    format,
    bytesAfter: blob.size,
  }
}

const drawWithBackground = async (
  svg: string,
  plan: ReturnType<typeof planSvgRaster>,
  background?: string,
) => {
  const canvas = await drawSvg(svg, plan.size, plan.draw)
  if (!background) return canvas
  const flat = createCanvas(plan.size)
  const context = context2d(flat)
  context.fillStyle = background
  context.fillRect(0, 0, plan.size.width, plan.size.height)
  context.drawImage(canvas, 0, 0)
  return flat
}
