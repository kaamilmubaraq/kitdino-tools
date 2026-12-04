/** Sheet sizes for a blank page, in points (1 point = 1/72 inch), portrait. */
export const PAGE_SIZES = {
  a4: { width: 595, height: 842 },
  a5: { width: 420, height: 595 },
  letter: { width: 612, height: 792 },
  legal: { width: 612, height: 1008 },
} as const

export type PageSizeName = keyof typeof PAGE_SIZES
export type Orientation = 'portrait' | 'landscape'

export interface PageSize {
  width: number
  height: number
}

const turned = ({ width, height }: PageSize, orientation: Orientation): PageSize => {
  const short = Math.min(width, height)
  const long = Math.max(width, height)
  return orientation === 'landscape' ? { width: long, height: short } : { width: short, height: long }
}

/**
 * The size of a new blank page. `same` copies the page it goes next to (turned the way that page is), so the document
 * keeps one size. With no page to copy it gives A4.
 */
export function blankPageSize(
  choice: PageSizeName | 'same',
  orientation: Orientation,
  neighbour?: PageSize,
): PageSize {
  if (choice === 'same' && neighbour) return { width: neighbour.width, height: neighbour.height }
  return turned(PAGE_SIZES[choice === 'same' ? 'a4' : choice], orientation)
}
