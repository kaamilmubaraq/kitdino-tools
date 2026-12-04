import { PDFDocument } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'
import { makeTextPdf, pageTexts } from '../testing/fixtures'
import {
  addPageNumbers,
  addWatermark,
  deletePages,
  extractPages,
  mergePdfs,
  organizePdf,
  rotatePdf,
  splitPdf,
  zipSplitParts,
} from './index'

const rotations = async (bytes: Uint8Array) =>
  (await PDFDocument.load(bytes)).getPages().map((page) => page.getRotation().angle)

describe('mergePdfs', () => {
  it('joins files in the given order', async () => {
    const merged = await mergePdfs([await makeTextPdf(['a', 'b']), await makeTextPdf(['c'])])
    expect(await pageTexts(merged)).toEqual(['a', 'b', 'c'])
  })

  it('reports progress and refuses an empty list', async () => {
    const progress: number[] = []
    await mergePdfs([await makeTextPdf(['a']), await makeTextPdf(['b'])], {
      onProgress: (f) => progress.push(f),
    })
    expect(progress).toEqual([0.5, 1])
    await expect(mergePdfs([])).rejects.toMatchObject({ code: 'pdf-nothing-to-merge' })
  })

  it('names the broken file', async () => {
    const error = await mergePdfs([await makeTextPdf(['a']), new Uint8Array([1, 2, 3])]).catch((e) => e)
    expect(error).toBeInstanceOf(ToolError)
    expect(error.message).toMatch(/^File 2:/)
  })

  it('stops when aborted', async () => {
    const controller = new AbortController()
    controller.abort()
    await expect(mergePdfs([await makeTextPdf(['a'])], { signal: controller.signal })).rejects.toThrow()
  })
})

describe('splitPdf', () => {
  it('splits by ranges, one file per group', async () => {
    const parts = await splitPdf(await makeTextPdf(['a', 'b', 'c', 'd']), {
      type: 'ranges',
      ranges: '1-2, 4',
    })
    expect(parts.map((part) => part.label)).toEqual(['pages-1-2', 'page-4'])
    expect(await pageTexts(parts[0]!.bytes)).toEqual(['a', 'b'])
    expect(await pageTexts(parts[1]!.bytes)).toEqual(['d'])
  })

  it('splits every N pages, with a shorter last file', async () => {
    const parts = await splitPdf(await makeTextPdf(['a', 'b', 'c', 'd', 'e']), { type: 'every', pages: 2 })
    expect(parts.map((part) => part.pages)).toEqual([[1, 2], [3, 4], [5]])
  })

  it('makes one file per page', async () => {
    const parts = await splitPdf(await makeTextPdf(['a', 'b', 'c']), { type: 'each' })
    expect(parts.map((part) => part.label)).toEqual(['page-1', 'page-2', 'page-3'])
  })

  it('rejects a bad chunk size', async () => {
    await expect(splitPdf(await makeTextPdf(['a']), { type: 'every', pages: 0 })).rejects.toBeInstanceOf(
      ToolError,
    )
  })
})

describe('zipSplitParts', () => {
  it('names each file after the part', async () => {
    const { unzipSync } = await import('fflate')
    const parts = await splitPdf(await makeTextPdf(['a', 'b', 'c']), { type: 'ranges', ranges: '1-2, 3' })
    expect(Object.keys(unzipSync(await zipSplitParts(parts, 'notes')))).toEqual([
      'notes-pages-1-2.pdf',
      'notes-page-3.pdf',
    ])
  })
})

describe('organizePdf', () => {
  it('reorders, rotates, deletes and duplicates in one pass', async () => {
    const source = await makeTextPdf(['a', 'b', 'c'])
    const result = await organizePdf(source, [
      { source: 2 },
      { source: 0, rotate: 90 },
      { source: 0, rotate: 180 },
    ])
    expect(await pageTexts(result)).toEqual(['c', 'a', 'a'])
    expect(await rotations(result)).toEqual([0, 90, 180])
  })

  it('adds to a page that is already rotated', async () => {
    const turned = await rotatePdf(await makeTextPdf(['a']), { degrees: 90 })
    const result = await organizePdf(turned, [{ source: 0, rotate: 270 }])
    expect(await rotations(result)).toEqual([0])
  })

  it('keeps the title of the original', async () => {
    const doc = await PDFDocument.load(await makeTextPdf(['a']))
    doc.setTitle('Lecture notes')
    const result = await organizePdf(await doc.save(), [{ source: 0 }])
    expect((await PDFDocument.load(result)).getTitle()).toBe('Lecture notes')
  })

  it('rejects an empty plan, a missing page and a crooked turn', async () => {
    const source = await makeTextPdf(['a'])
    await expect(organizePdf(source, [])).rejects.toMatchObject({ code: 'pdf-no-pages' })
    await expect(organizePdf(source, [{ source: 5 }])).rejects.toMatchObject({ code: 'pdf-page-range' })
    await expect(organizePdf(source, [{ source: 0, rotate: 45 }])).rejects.toMatchObject({
      code: 'pdf-bad-rotation',
    })
  })
})

describe('rotatePdf', () => {
  it('turns only the chosen pages', async () => {
    const result = await rotatePdf(await makeTextPdf(['a', 'b', 'c']), { degrees: 90, pages: '2-3' })
    expect(await rotations(result)).toEqual([0, 90, 90])
  })

  it('accepts a quarter turn the other way and wraps around', async () => {
    const result = await rotatePdf(await makeTextPdf(['a']), { degrees: -90 })
    expect(await rotations(result)).toEqual([270])
  })

  it('refuses angles that are not quarter turns', async () => {
    await expect(rotatePdf(await makeTextPdf(['a']), { degrees: 30 })).rejects.toMatchObject({
      code: 'pdf-bad-rotation',
    })
  })
})

describe('deletePages and extractPages', () => {
  it('deletes the chosen pages', async () => {
    const result = await deletePages(await makeTextPdf(['a', 'b', 'c', 'd']), { pages: '2, 4' })
    expect(await pageTexts(result)).toEqual(['a', 'c'])
  })

  it('will not delete every page', async () => {
    await expect(deletePages(await makeTextPdf(['a', 'b']), { pages: '1-2' })).rejects.toMatchObject({
      code: 'pdf-no-pages',
    })
  })

  it('extracts pages in the order written', async () => {
    const result = await extractPages(await makeTextPdf(['a', 'b', 'c']), { pages: '3, 1' })
    expect(await pageTexts(result)).toEqual(['c', 'a'])
  })

  it('rejects a page that does not exist', async () => {
    await expect(extractPages(await makeTextPdf(['a']), { pages: '2' })).rejects.toThrow(
      /Page 2 does not exist/,
    )
  })
})

describe('addPageNumbers', () => {
  it('prints "n / total" on every page', async () => {
    const result = await addPageNumbers(await makeTextPdf(['a', 'b']), { format: '{n} / {total}' })
    expect((await pageTexts(result)).map((text) => text.replace(/\s+/g, ' '))).toEqual(['a 1 / 2', 'b 2 / 2'])
  })

  it('numbers only the chosen pages, starting from firstNumber', async () => {
    const result = await addPageNumbers(await makeTextPdf(['a', 'b']), {
      pages: '2',
      firstNumber: 10,
      position: 'top-right',
    })
    expect((await pageTexts(result)).map((text) => text.replace(/\s+/g, ' '))).toEqual(['a', 'b 11'])
  })

  it('handles pages saved sideways', async () => {
    const turned = await rotatePdf(await makeTextPdf(['a']), { degrees: 90 })
    const result = await addPageNumbers(turned, { position: 'bottom-right' })
    expect(await rotations(result)).toEqual([90])
    expect(await pageTexts(result)).toHaveLength(1)
  })

  it('explains characters the font cannot draw', async () => {
    await expect(addPageNumbers(await makeTextPdf(['a']), { format: '第{n}页' })).rejects.toMatchObject({
      code: 'pdf-text-unsupported',
    })
  })
})

describe('addWatermark', () => {
  it('writes the text on each page', async () => {
    const result = await addWatermark(await makeTextPdf(['a', 'b']), { text: 'DRAFT' })
    const texts = await pageTexts(result)
    expect(texts.every((text) => text.includes('DRAFT'))).toBe(true)
  })

  it('marks only the chosen pages', async () => {
    const result = await addWatermark(await makeTextPdf(['a', 'b']), { text: 'COPY', pages: '2', angle: 0 })
    const texts = await pageTexts(result)
    expect(texts[0]).toBe('a')
    expect(texts[1]).toContain('COPY')
  })

  it('needs some text', async () => {
    await expect(addWatermark(await makeTextPdf(['a']), { text: '  ' })).rejects.toMatchObject({
      code: 'pdf-empty-text',
    })
  })
})
