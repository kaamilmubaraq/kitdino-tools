/** Page and picture geometry for images-to-PDF. Pure maths, no PDF library. */

export type PageSize = 'a3' | 'a4' | 'a5' | 'letter' | 'legal' | 'fit'
export type Orientation = 'auto' | 'portrait' | 'landscape'

/** Standard paper in points (1 point = 1/72 inch), portrait. */
export const PAPER = {
  a3: { width: 841.89, height: 1190.55 },
  a4: { width: 595.28, height: 841.89 },
  a5: { width: 419.53, height: 595.28 },
  letter: { width: 612, height: 792 },
  legal: { width: 612, height: 1008 },
} as const

/** One CSS pixel is 0.75 point: a "fit" page is as big as the picture looks on screen. */
const PIXEL_TO_POINT = 0.75

export interface LayoutOptions {
  pageSize: PageSize
  orientation: Orientation
  /** Space between the page edge and the picture, in points. */
  margin: number
}

export interface Placement {
  pageWidth: number
  pageHeight: number
  /** Bottom-left corner and size of the picture box, in points. */
  x: number
  y: number
  width: number
  height: number
}

/**
 * Chooses the page and the picture box for an image of `imageWidth` x `imageHeight` pixels
 * (as displayed, after any turning). The picture is centred and never distorted.
 */
export function layoutImage(imageWidth: number, imageHeight: number, options: LayoutOptions): Placement {
  const margin = Math.max(0, options.margin)
  if (options.pageSize === 'fit') {
    const width = imageWidth * PIXEL_TO_POINT
    const height = imageHeight * PIXEL_TO_POINT
    return {
      pageWidth: width + 2 * margin,
      pageHeight: height + 2 * margin,
      x: margin,
      y: margin,
      width,
      height,
    }
  }

  const paper = PAPER[options.pageSize]
  const landscape =
    options.orientation === 'auto' ? imageWidth > imageHeight : options.orientation === 'landscape'
  const pageWidth = landscape ? paper.height : paper.width
  const pageHeight = landscape ? paper.width : paper.height
  const room = { width: Math.max(1, pageWidth - 2 * margin), height: Math.max(1, pageHeight - 2 * margin) }
  const scale = Math.min(room.width / imageWidth, room.height / imageHeight)
  const width = imageWidth * scale
  const height = imageHeight * scale
  return { pageWidth, pageHeight, x: (pageWidth - width) / 2, y: (pageHeight - height) / 2, width, height }
}

/**
 * Reads the EXIF orientation of a JPEG (1 to 8), or 1 when there is none.
 * Phones store photos sideways and record the turn here.
 */
export function readJpegOrientation(bytes: Uint8Array): number {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  if (bytes.length < 4 || view.getUint16(0) !== 0xffd8) return 1
  let offset = 2
  while (offset + 4 <= bytes.length) {
    const marker = view.getUint16(offset)
    if ((marker & 0xff00) !== 0xff00 || marker === 0xffda) return 1
    const length = view.getUint16(offset + 2)
    if (marker === 0xffe1 && length >= 16 && view.getUint32(offset + 4) === 0x45786966) {
      return readTiffOrientation(view, offset + 10, offset + 2 + length)
    }
    offset += 2 + length
  }
  return 1
}

function readTiffOrientation(view: DataView, tiff: number, end: number): number {
  if (end > view.byteLength || tiff + 8 > end) return 1
  const little = view.getUint16(tiff) === 0x4949
  const ifd = tiff + view.getUint32(tiff + 4, little)
  if (ifd + 2 > end) return 1
  const entries = view.getUint16(ifd, little)
  for (let index = 0; index < entries; index++) {
    const entry = ifd + 2 + index * 12
    if (entry + 12 > end) return 1
    if (view.getUint16(entry, little) === 0x0112) {
      const value = view.getUint16(entry + 8, little)
      return value >= 1 && value <= 8 ? value : 1
    }
  }
  return 1
}

/** Clockwise degrees a viewer applies to show an EXIF-oriented photo upright (mirrored cases are ignored). */
export const orientationToTurn = (orientation: number): 0 | 90 | 180 | 270 =>
  orientation === 3 ? 180 : orientation === 6 ? 90 : orientation === 8 ? 270 : 0
