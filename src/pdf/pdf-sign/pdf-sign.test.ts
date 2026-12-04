import { PDFDict, PDFDocument, PDFName } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'
import { makeJpegHeader, makePng, makeTextPdf } from '../testing/fixtures'
import { signPdf } from './index'

/** How many pictures a page uses. */
async function imagesOnPage(bytes: Uint8Array, pageIndex: number) {
  const doc = await PDFDocument.load(bytes)
  const resources = doc.getPage(pageIndex).node.Resources()
  const xObjects = resources?.lookupMaybe(PDFName.of('XObject'), PDFDict)
  return xObjects ? xObjects.keys().length : 0
}

describe('signPdf', () => {
  it('puts the signature on the chosen page only', async () => {
    const result = await signPdf(await makeTextPdf(['a', 'b']), makePng(60, 20), { page: 2, x: 40, y: 300 })
    expect(await imagesOnPage(result, 0)).toBe(0)
    expect(await imagesOnPage(result, 1)).toBe(1)
  })

  it('accepts several placements and a JPEG', async () => {
    const result = await signPdf(await makeTextPdf(['a', 'b']), makeJpegHeader(100, 40), [
      { page: 1, x: 0, y: 0, scale: 0.5 },
      { page: 2, x: 10, y: 10, width: 80 },
    ])
    expect(await imagesOnPage(result, 0)).toBe(1)
    expect(await imagesOnPage(result, 1)).toBe(1)
  })

  it('rejects a page that does not exist, a non-image and no placement', async () => {
    const pdf = await makeTextPdf(['a'])
    await expect(signPdf(pdf, makePng(10, 10), { page: 3, x: 0, y: 0 })).rejects.toMatchObject({
      code: 'pdf-page-range',
    })
    await expect(signPdf(pdf, new Uint8Array([1, 2, 3]), { page: 1, x: 0, y: 0 })).rejects.toBeInstanceOf(
      ToolError,
    )
    await expect(signPdf(pdf, makePng(10, 10), [])).rejects.toMatchObject({ code: 'pdf-no-placement' })
  })
})
