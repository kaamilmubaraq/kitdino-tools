import { ToolError } from '@kitdino/tools/shared/errors'
import {
  applyFilter,
  type Corners,
  clampCorners,
  defaultCorners,
  isBelievablePage,
  isConvexQuad,
  isFilterId,
  moveCorner,
  movePage,
  orderCorners,
  outputSize,
  pageFileName,
  planPdfPage,
  quadArea,
  removePage,
  rotateBy,
  selectionAfterRemove,
  toGrey,
  toPixels,
  toScan,
  wholePicture,
} from './index'

const square: Corners = {
  tl: { x: 0.1, y: 0.1 },
  tr: { x: 0.9, y: 0.1 },
  br: { x: 0.9, y: 0.9 },
  bl: { x: 0.1, y: 0.9 },
}

describe('orderCorners', () => {
  it('names corners whatever order they come in', () => {
    const shuffled = [square.br, square.tl, square.bl, square.tr]
    expect(orderCorners(shuffled)).toEqual(square)
  })

  it('handles a tilted page', () => {
    const tilted = [
      { x: 30, y: 5 },
      { x: 95, y: 30 },
      { x: 70, y: 95 },
      { x: 5, y: 70 },
    ]
    const ordered = orderCorners(tilted)
    expect(new Set(Object.values(ordered)).size).toBe(4)
    expect(ordered.tl).toEqual({ x: 30, y: 5 })
    expect(ordered.br).toEqual({ x: 70, y: 95 })
  })

  it('needs exactly four points', () => {
    expect(() => orderCorners([{ x: 0, y: 0 }])).toThrow(ToolError)
  })
})

describe('quad checks', () => {
  it('measures area and convexity', () => {
    expect(quadArea(square)).toBeCloseTo(0.64)
    expect(isConvexQuad(square)).toBe(true)
  })

  it('rejects a twisted shape and a flat one', () => {
    expect(isConvexQuad({ ...square, tr: square.br, br: square.tr })).toBe(false)
    const line: Corners = { tl: { x: 0, y: 0 }, tr: { x: 1, y: 1 }, br: { x: 2, y: 2 }, bl: { x: 3, y: 3 } }
    expect(isConvexQuad(line)).toBe(false)
  })

  it('believes only pages that cover enough of the photo', () => {
    expect(isBelievablePage(square)).toBe(true)
    const small = toPixels(square, 0.2, 0.2)
    expect(isBelievablePage(small)).toBe(false)
  })
})

describe('corner editing', () => {
  it('keeps a dragged corner inside the photo', () => {
    expect(moveCorner(square, 'tl', { x: -3, y: 2 }).tl).toEqual({ x: 0, y: 1 })
    expect(moveCorner(square, 'br', { x: 0.5, y: 0.5 }).br).toEqual({ x: 0.5, y: 0.5 })
  })

  it('clamps every corner', () => {
    const wild = { ...square, tr: { x: 4, y: -1 } }
    expect(clampCorners(wild).tr).toEqual({ x: 1, y: 0 })
  })

  it('offers an inset default and the whole picture', () => {
    expect(defaultCorners().tl.x).toBeGreaterThan(0)
    expect(wholePicture().br).toEqual({ x: 1, y: 1 })
  })
})

describe('outputSize', () => {
  it('keeps the proportions of the page', () => {
    const pixels = toPixels(square, 1000, 2000)
    expect(outputSize(pixels, 5000)).toEqual({ width: 800, height: 1600 })
  })

  it('scales down to the longest side and never up', () => {
    const pixels = toPixels(square, 1000, 2000)
    expect(outputSize(pixels, 800)).toEqual({ width: 400, height: 800 })
    expect(outputSize(pixels, 99999).height).toBe(1600)
  })

  it('never returns zero', () => {
    const dot = toPixels(wholePicture(), 0, 0)
    expect(outputSize(dot, 100)).toEqual({ width: 1, height: 1 })
  })
})

describe('filters', () => {
  it('turns colour to grey', () => {
    const pixels = new Uint8ClampedArray([255, 0, 0, 255, 0, 255, 0, 255])
    toGrey(pixels)
    expect(pixels[0]).toBe(pixels[1])
    expect(pixels[1]).toBe(pixels[2])
    expect(pixels[3]).toBe(255)
    expect(pixels[0]).toBeLessThan(pixels[4] ?? 0)
  })

  it('makes ink black and paper white even across a shadow', () => {
    const width = 60
    const height = 40
    const pixels = new Uint8ClampedArray(width * height * 4)
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const shade = 240 - Math.round((x / width) * 90) // a shadow that darkens to the right
        const ink = y === 20 && x > 10 && x < 50
        const at = (y * width + x) * 4
        pixels.set([ink ? shade - 120 : shade, ink ? shade - 120 : shade, ink ? shade - 120 : shade, 255], at)
      }
    }
    toScan(pixels, width, height)
    expect(pixels[(20 * width + 30) * 4]).toBe(0)
    expect(pixels[(5 * width + 55) * 4]).toBe(255)
    expect(pixels[(5 * width + 5) * 4]).toBe(255)
  })

  it('leaves the original alone and survives an empty picture', () => {
    const pixels = new Uint8ClampedArray([10, 20, 30, 255])
    applyFilter('original', pixels, 1, 1)
    expect(Array.from(pixels)).toEqual([10, 20, 30, 255])
    expect(() => toScan(new Uint8ClampedArray(0), 0, 0)).not.toThrow()
  })

  it('checks filter ids', () => {
    expect(isFilterId('scan')).toBe(true)
    expect(isFilterId('sepia')).toBe(false)
  })
})

describe('rotation', () => {
  it('turns by quarters and wraps', () => {
    expect(rotateBy(0, 1)).toBe(90)
    expect(rotateBy(270, 1)).toBe(0)
    expect(rotateBy(0, -1)).toBe(270)
    expect(rotateBy(90, 4)).toBe(90)
  })
})

describe('page list', () => {
  const pages = ['a', 'b', 'c', 'd']

  it('moves a page and keeps the original list', () => {
    expect(movePage(pages, 0, 2)).toEqual(['b', 'c', 'a', 'd'])
    expect(movePage(pages, 3, 0)).toEqual(['d', 'a', 'b', 'c'])
    expect(pages).toEqual(['a', 'b', 'c', 'd'])
  })

  it('keeps the target inside the list and ignores a bad source', () => {
    expect(movePage(pages, 1, 99)).toEqual(['a', 'c', 'd', 'b'])
    expect(movePage(pages, 1, -5)).toEqual(['b', 'a', 'c', 'd'])
    expect(movePage(pages, 9, 0)).toEqual(pages)
  })

  it('removes a page', () => {
    expect(removePage(pages, 1)).toEqual(['a', 'c', 'd'])
    expect(removePage(pages, 7)).toEqual(pages)
  })

  it('picks what to show after a removal', () => {
    expect(selectionAfterRemove(1, 3)).toBe(1)
    expect(selectionAfterRemove(3, 3)).toBe(2)
    expect(selectionAfterRemove(0, 0)).toBeUndefined()
  })
})

describe('planPdfPage', () => {
  it('fits the page to the picture', () => {
    const place = planPdfPage(1000, 2000, 'fit')
    expect(place.pageHeight).toBeCloseTo(841.89)
    expect(place.pageWidth / place.pageHeight).toBeCloseTo(0.5)
    expect(place.x).toBe(0)
  })

  it('centres the picture on A4 with a margin, and turns the sheet for wide pictures', () => {
    const tall = planPdfPage(1000, 1400, 'a4')
    expect(tall.pageWidth).toBeCloseTo(595.28)
    expect(tall.x).toBeGreaterThanOrEqual(18)
    expect(tall.x + tall.width).toBeLessThanOrEqual(tall.pageWidth - 18 + 1e-6)
    const wide = planPdfPage(1400, 1000, 'letter')
    expect(wide.pageWidth).toBe(792)
    expect(wide.pageHeight).toBe(612)
  })

  it('rejects an empty picture', () => {
    expect(() => planPdfPage(0, 100, 'a4')).toThrow(ToolError)
  })
})

describe('pageFileName', () => {
  const date = new Date('2026-12-04T10:00:00Z')

  it('names pages with padded numbers', () => {
    expect(pageFileName(date, 3, 12, 'jpg')).toBe('scan-2026-12-04-page-03.jpg')
    expect(pageFileName(date, 7, 120, 'jpg')).toBe('scan-2026-12-04-page-007.jpg')
  })

  it('names the PDF by date', () => {
    expect(pageFileName(date, 1, 1, 'pdf')).toBe('scan-2026-12-04.pdf')
  })
})
