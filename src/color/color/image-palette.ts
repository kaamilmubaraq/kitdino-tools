import { formatHex } from 'culori'
import { ToolError } from '../../shared/errors'

export interface PaletteColor {
  hex: string
  /** Share of the picture, 0 to 1. */
  share: number
}

export interface ImagePaletteOptions {
  /** How many colours to return, 2 to 16. Default 6. */
  count?: number
  /** Look at about this many pixels at most (faster on big pictures). Default 40,000. */
  sampleSize?: number
}

type Pixel = [number, number, number]

/** Index near the middle where the channel value changes, so identical colours are never split apart. */
function splitIndex(sorted: Pixel[], channel: number): number {
  const middle = sorted.length >> 1
  for (let offset = 0; offset < sorted.length; offset++) {
    for (const index of [middle - offset, middle + offset]) {
      if (index > 0 && index < sorted.length && sorted[index]![channel] !== sorted[index - 1]![channel])
        return index
    }
  }
  return middle
}

/**
 * Picks the main colours of a picture from its RGBA pixels (for example `ImageData.data`)
 * with the median-cut method. Mostly see-through pixels are ignored.
 */
export function extractPalette(rgba: ArrayLike<number>, options: ImagePaletteOptions = {}): PaletteColor[] {
  const { count = 6, sampleSize = 40_000 } = options
  if (!Number.isInteger(count) || count < 2 || count > 16)
    throw new ToolError('Choose from 2 to 16 colours.', 'palette-count')
  const total = Math.floor(rgba.length / 4)
  const stride = Math.max(1, Math.floor(total / sampleSize))
  const pixels: Pixel[] = []
  for (let index = 0; index < total; index += stride) {
    const at = index * 4
    if (rgba[at + 3]! >= 125) pixels.push([rgba[at]!, rgba[at + 1]!, rgba[at + 2]!])
  }
  if (pixels.length === 0)
    throw new ToolError('This picture has no visible pixels to take colours from.', 'palette-empty')

  const boxes: Pixel[][] = [pixels]
  while (boxes.length < count) {
    // Split the box with the widest colour spread along its widest channel at the median.
    let target = -1
    let widest = 0
    let channel = 0
    boxes.forEach((box, boxIndex) => {
      if (box.length < 2) return
      for (let c = 0; c < 3; c++) {
        let low = 255
        let high = 0
        for (const pixel of box) {
          low = Math.min(low, pixel[c]!)
          high = Math.max(high, pixel[c]!)
        }
        if (high - low > widest) [widest, target, channel] = [high - low, boxIndex, c]
      }
    })
    if (target === -1) break
    const sorted = boxes[target]!.sort((a, b) => a[channel]! - b[channel]!)
    const middle = splitIndex(sorted, channel)
    boxes.splice(target, 1, sorted.slice(0, middle), sorted.slice(middle))
  }

  return boxes
    .map((box) => {
      const sum = box.reduce<Pixel>(
        (acc, pixel) => [acc[0] + pixel[0], acc[1] + pixel[1], acc[2] + pixel[2]],
        [0, 0, 0],
      )
      const [r, g, b] = sum.map((value) => value / box.length / 255) as Pixel
      return { hex: formatHex({ mode: 'rgb', r, g, b }).toUpperCase(), share: box.length / pixels.length }
    })
    .sort((a, b) => b.share - a.share)
}
