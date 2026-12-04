import { PDFDocument } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'
import { makeTextPdf } from '../testing/fixtures'
import { readPdfInfo, updatePdfInfo } from './index'

describe('readPdfInfo', () => {
  it('reports pages, size and metadata', async () => {
    const doc = await PDFDocument.load(await makeTextPdf(['a', 'b'], [200, 300]))
    doc.setTitle('Essay')
    doc.setAuthor('Sam')
    const bytes = await doc.save()
    const info = await readPdfInfo(bytes)
    expect(info).toMatchObject({
      pageCount: 2,
      encrypted: false,
      firstPage: { width: 200, height: 300 },
      fileSize: bytes.length,
    })
    expect(info.metadata).toMatchObject({ title: 'Essay', author: 'Sam' })
  })

  it('swaps the size of a sideways first page', async () => {
    const doc = await PDFDocument.load(await makeTextPdf(['a'], [200, 300]))
    doc.getPage(0).setRotation({ type: 'degrees' as never, angle: 90 })
    const info = await readPdfInfo(await doc.save())
    expect(info.firstPage).toEqual({ width: 300, height: 200 })
  })

  it('rejects a file that is not a PDF', async () => {
    await expect(readPdfInfo(new Uint8Array([1, 2, 3]))).rejects.toBeInstanceOf(ToolError)
  })
})

describe('updatePdfInfo', () => {
  it('sets fields and leaves the rest', async () => {
    const edited = await updatePdfInfo(await makeTextPdf(['a']), {
      title: 'New',
      subject: 'Maths',
      keywords: 'exam, notes',
    })
    const info = await readPdfInfo(edited)
    expect(info.metadata).toMatchObject({ title: 'New', subject: 'Maths', keywords: 'exam, notes' })
    expect(info.pageCount).toBe(1)
  })

  it('removes a field with an empty string', async () => {
    const withAuthor = await updatePdfInfo(await makeTextPdf(['a']), { author: 'Sam', title: 'T' })
    const result = await readPdfInfo(await updatePdfInfo(withAuthor, { author: '' }))
    expect(result.metadata.author).toBeUndefined()
    expect(result.metadata.title).toBe('T')
  })

  it('strips everything on request', async () => {
    const withData = await updatePdfInfo(await makeTextPdf(['a']), {
      author: 'Sam',
      title: 'T',
      creator: 'Word',
    })
    const result = await readPdfInfo(await updatePdfInfo(withData, {}, { removeAll: true }))
    expect(result.metadata).toEqual({})
  })
})
