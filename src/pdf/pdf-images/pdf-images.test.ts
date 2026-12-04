import { PDFDocument } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'
import { makeJpegHeader, makePng } from '../testing/fixtures'
import { imagesToPdf, layoutImage, planRender, readJpegOrientation, zipRenderedPages } from './index'

const pageSizes = async (bytes: Uint8Array) =>
  (await PDFDocument.load(bytes))
    .getPages()
    .map((page) => page.getSize())
    .map(({ width, height }) => [Math.round(width), Math.round(height)])

describe('imagesToPdf', () => {
  it('makes one A4 page per picture, switching to landscape for wide ones', async () => {
    const pdf = await imagesToPdf([makePng(40, 80), makePng(80, 40), makeJpegHeader(30, 30)])
    expect(await pageSizes(pdf)).toEqual([
      [595, 842],
      [842, 595],
      [595, 842],
    ])
  })

  it('supports Letter, forced orientation and margins', async () => {
    const pdf = await imagesToPdf([makePng(10, 10)], {
      pageSize: 'letter',
      orientation: 'landscape',
      margin: 10,
    })
    expect(await pageSizes(pdf)).toEqual([[792, 612]])
  })

  it('supports A3, A5 and Legal pages', async () => {
    const sizes: Record<string, number[]> = { a3: [842, 1191], a5: [420, 595], legal: [612, 1008] }
    for (const [pageSize, expected] of Object.entries(sizes)) {
      const pdf = await imagesToPdf([makePng(40, 80)], { pageSize: pageSize as 'a3' })
      expect(await pageSizes(pdf)).toEqual([expected])
    }
  })

  it('fits the page to the picture', async () => {
    const pdf = await imagesToPdf([makePng(200, 100)], { pageSize: 'fit', margin: 10 })
    expect(await pageSizes(pdf)).toEqual([[170, 95]])
  })

  it('stands a sideways phone photo upright', async () => {
    // Stored 200 wide by 100 tall, EXIF says turn 90: it is a portrait photo, so an A4 portrait page.
    const pdf = await imagesToPdf([makeJpegHeader(200, 100, 3, 6)])
    expect(await pageSizes(pdf)).toEqual([[595, 842]])
  })

  it('reports progress', async () => {
    const progress: number[] = []
    await imagesToPdf([makePng(5, 5), makePng(5, 5)], { onProgress: (f) => progress.push(f) })
    expect(progress).toEqual([0.5, 1])
  })

  it('rejects no pictures, unsupported formats and damaged files', async () => {
    await expect(imagesToPdf([])).rejects.toMatchObject({ code: 'pdf-no-images' })
    await expect(imagesToPdf([new Uint8Array([0x52, 0x49, 0x46, 0x46])])).rejects.toMatchObject({
      code: 'pdf-image-format',
    })
    await expect(imagesToPdf([Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 1, 2])])).rejects.toBeInstanceOf(
      ToolError,
    )
  })

  it('stops when aborted', async () => {
    const controller = new AbortController()
    controller.abort()
    await expect(imagesToPdf([makePng(5, 5)], { signal: controller.signal })).rejects.toThrow()
  })
})

describe('layoutImage', () => {
  it('centres and scales to fit inside the margins without distortion', () => {
    const box = layoutImage(1000, 500, { pageSize: 'a4', orientation: 'portrait', margin: 50 })
    expect(box.width).toBeCloseTo(595.28 - 100)
    expect(box.height).toBeCloseTo((595.28 - 100) / 2)
    expect(box.x).toBeCloseTo(50)
    expect(box.y).toBeCloseTo((841.89 - box.height) / 2)
  })
})

describe('readJpegOrientation', () => {
  it('reads the EXIF turn, and says 1 when there is none or the file is odd', () => {
    expect(readJpegOrientation(makeJpegHeader(10, 10, 3, 8))).toBe(8)
    expect(readJpegOrientation(makeJpegHeader(10, 10))).toBe(1)
    expect(readJpegOrientation(new Uint8Array([1, 2]))).toBe(1)
    expect(readJpegOrientation(makeJpegHeader(10, 10, 3, 6).slice(0, 14))).toBe(1)
  })
})

describe('planRender', () => {
  it('scales by dpi', () => {
    expect(planRender(612, 792, 144, 1e9)).toEqual({ scale: 2, width: 1224, height: 1584 })
  })

  it('shrinks pages that would pass the pixel budget', () => {
    const plan = planRender(612, 792, 600, 4_000_000)
    expect(plan.width * plan.height).toBeLessThanOrEqual(4_000_000)
    expect(plan.width / plan.height).toBeCloseTo(612 / 792, 1)
  })
})

describe('zipRenderedPages', () => {
  it('names files by padded page number', async () => {
    const { unzipSync } = await import('fflate')
    const blob = (text: string) => new Blob([text])
    const zip = await zipRenderedPages(
      [
        { pageNumber: 1, width: 1, height: 1, mimeType: 'image/png', blob: blob('one') },
        { pageNumber: 12, width: 1, height: 1, mimeType: 'image/png', blob: blob('twelve') },
      ],
      'notes',
    )
    expect(Object.keys(unzipSync(zip))).toEqual(['notes-page-001.png', 'notes-page-012.png'])
  })
})
