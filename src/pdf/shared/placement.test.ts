import { degrees, PDFDocument } from '@cantoo/pdf-lib'
import { toPagePlacement, visualSize } from './placement'

async function pageRotated(angle: number) {
  const page = (await PDFDocument.create()).addPage([200, 100])
  page.setRotation(degrees(angle))
  return page
}

describe('toPagePlacement', () => {
  it('leaves an upright page alone', async () => {
    expect(toPagePlacement(await pageRotated(0), { x: 10, y: 20 })).toEqual({ x: 10, y: 20, angle: 0 })
  })

  it('maps the visual bottom-left corner of rotated pages to the right page corner', async () => {
    // 200x100 page: displayed rotated 90 degrees clockwise, the visual bottom-left is the user bottom-right.
    expect(toPagePlacement(await pageRotated(90), { x: 0, y: 0 })).toEqual({ x: 200, y: 0, angle: 90 })
    expect(toPagePlacement(await pageRotated(180), { x: 0, y: 0 })).toEqual({ x: 200, y: 100, angle: 180 })
    expect(toPagePlacement(await pageRotated(270), { x: 0, y: 0 })).toEqual({ x: 0, y: 100, angle: 270 })
  })

  it('swaps width and height for sideways pages', async () => {
    expect(visualSize(await pageRotated(90))).toMatchObject({ width: 100, height: 200 })
    expect(visualSize(await pageRotated(180))).toMatchObject({ width: 200, height: 100 })
  })
})
