import type { PDFPage } from '@cantoo/pdf-lib'

/** A spot on the page as the reader sees it, in points from the bottom-left corner. */
export interface VisualPoint {
  x: number
  y: number
}

/** Where to draw in the page's own coordinates, and the angle that keeps text upright. */
export interface PagePlacement {
  x: number
  y: number
  /** Degrees to add to the drawing angle so it looks right on a rotated page. */
  angle: number
}

/** Size of the page as displayed, after the page's own `/Rotate` is applied. */
export function visualSize(page: PDFPage): { width: number; height: number; rotation: number } {
  const { width, height } = page.getSize()
  const rotation = ((page.getRotation().angle % 360) + 360) % 360
  return rotation % 180 === 0 ? { width, height, rotation } : { width: height, height: width, rotation }
}

/**
 * Converts a point in the displayed page to the page's own coordinates.
 * Pages saved with `/Rotate 90` would otherwise get sideways page numbers, watermarks and signatures.
 */
export function toPagePlacement(page: PDFPage, point: VisualPoint): PagePlacement {
  const { width, height } = page.getSize()
  switch (visualSize(page).rotation) {
    case 90:
      return { x: width - point.y, y: point.x, angle: 90 }
    case 180:
      return { x: width - point.x, y: height - point.y, angle: 180 }
    case 270:
      return { x: point.y, y: height - point.x, angle: 270 }
    default:
      return { x: point.x, y: point.y, angle: 0 }
  }
}

/** Clockwise turn a viewer applies to a drawing, in degrees. */
export type Turn = 0 | 90 | 180 | 270

/**
 * Where to start drawing a picture or page that must be turned clockwise by `turn` to look upright.
 * pdf-lib turns around the bottom-left corner, so the corner moves with the turn. `box` is the area it fills
 * as displayed; the returned `width` and `height` are the unturned size to draw with.
 */
export function cornerForTurn(
  box: { x: number; y: number; width: number; height: number },
  turn: Turn,
): { x: number; y: number; width: number; height: number } {
  const sideways = turn === 90 || turn === 270
  const width = sideways ? box.height : box.width
  const height = sideways ? box.width : box.height
  const corner = {
    0: { x: box.x, y: box.y },
    90: { x: box.x, y: box.y + width },
    180: { x: box.x + width, y: box.y + height },
    270: { x: box.x + height, y: box.y },
  }[turn]
  return { ...corner, width, height }
}
