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
