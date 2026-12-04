import { PDFDocument } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'
import { makePng, makeTextPdf, pageTexts } from '../testing/fixtures'
import {
  addPageNumbers,
  addWatermark,
  anchorCenter,
  bookletOrder,
  bookletPdf,
  deletePages,
  extractPages,
  flattenPdf,
  formatPageNumber,
  mergePdfs,
  nUpPdf,
  organizePdf,
  reversePdf,
  rotatePdf,
  splitPdf,
  tileCenters,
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

describe('mergePdfs options', () => {
  it('takes only the chosen pages of each file', async () => {
    const merged = await mergePdfs([
      { bytes: await makeTextPdf(['a', 'b', 'c']), pages: '3, 1' },
      { bytes: await makeTextPdf(['x', 'y']) },
    ])
    expect(await pageTexts(merged)).toEqual(['c', 'a', 'x', 'y'])
  })

  it('puts a blank page between files, but not after the last', async () => {
    const merged = await mergePdfs([await makeTextPdf(['a']), await makeTextPdf(['b'])], {
      blankBetween: true,
    })
    expect(await pageTexts(merged)).toEqual(['a', '', 'b'])
  })

  it('alternates pages from each file, even when one is longer', async () => {
    const merged = await mergePdfs([await makeTextPdf(['a1', 'a2', 'a3']), await makeTextPdf(['b1', 'b2'])], {
      interleave: true,
    })
    expect(await pageTexts(merged)).toEqual(['a1', 'b1', 'a2', 'b2', 'a3'])
  })

  it('names the file whose page list is wrong', async () => {
    const error = await mergePdfs([
      await makeTextPdf(['a']),
      { bytes: await makeTextPdf(['b']), pages: '4' },
    ]).catch((e) => e)
    expect(error.message).toMatch(/^File 2: Page 4 does not exist/)
  })
})

describe('reversePdf', () => {
  it('puts the last page first', async () => {
    expect(await pageTexts(await reversePdf(await makeTextPdf(['a', 'b', 'c'])))).toEqual(['c', 'b', 'a'])
  })

  it('rejects a file that is not a PDF', async () => {
    await expect(reversePdf(new Uint8Array([1, 2, 3]))).rejects.toBeInstanceOf(ToolError)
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

  it('splits odd and even pages into two files', async () => {
    const parts = await splitPdf(await makeTextPdf(['a', 'b', 'c', 'd', 'e']), {
      type: 'ranges',
      ranges: 'odd, even',
    })
    expect(parts.map((part) => part.label)).toEqual(['odd-pages', 'even-pages'])
    expect(await pageTexts(parts[0]!.bytes)).toEqual(['a', 'c', 'e'])
    expect(await pageTexts(parts[1]!.bytes)).toEqual(['b', 'd'])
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

  it('writes roman numerals, padded numbers and the date', async () => {
    const source = await makeTextPdf(['a'])
    const roman = await addPageNumbers(source, { style: 'roman', firstNumber: 4, font: 'serif' })
    expect((await pageTexts(roman))[0]).toContain('iv')
    const bates = await addPageNumbers(source, {
      format: 'DOC-{n} {date}',
      digits: 6,
      today: new Date('2026-12-04T10:00:00Z'),
    })
    expect((await pageTexts(bates))[0]).toContain('DOC-000001 2026-12-04')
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

describe('formatPageNumber', () => {
  it('writes arabic, roman and letter styles', () => {
    expect(formatPageNumber(7)).toBe('7')
    expect(formatPageNumber(7, 'arabic', 4)).toBe('0007')
    expect(formatPageNumber(1994, 'roman')).toBe('mcmxciv')
    expect(formatPageNumber(1, 'letters')).toBe('A')
    expect(formatPageNumber(27, 'letters')).toBe('AA')
  })

  it('falls back to digits for numbers a style cannot write', () => {
    expect(formatPageNumber(0, 'roman')).toBe('0')
    expect(formatPageNumber(-2, 'letters')).toBe('-2')
    expect(formatPageNumber(5000, 'roman')).toBe('5000')
  })
})

describe('watermark layout', () => {
  it('pins a mark to a corner or the centre', () => {
    const page = { width: 600, height: 800 }
    const mark = { width: 100, height: 20 }
    expect(anchorCenter(page, mark, 0, 'center', 28)).toEqual({ x: 300, y: 400 })
    expect(anchorCenter(page, mark, 0, 'bottom-left', 28)).toEqual({ x: 78, y: 38 })
    expect(anchorCenter(page, mark, 0, 'top-right', 28)).toEqual({ x: 522, y: 762 })
  })

  it('tiles marks across the whole page, and every tile touches it', () => {
    const page = { width: 600, height: 800 }
    const mark = { width: 100, height: 20 }
    const flat = tileCenters(page, mark, 0, 1)
    expect(flat.length).toBeGreaterThan(20)
    expect(flat.every(({ x, y }) => x > -50 && x < 650 && y > -10 && y < 810)).toBe(true)
    expect(flat).toContainEqual({ x: 300, y: 400 })
  })

  it('refuses marks too small to repeat', () => {
    expect(() => tileCenters({ width: 600, height: 800 }, { width: 1, height: 1 }, 0, 0)).toThrow(ToolError)
  })
})

describe('addWatermark options', () => {
  it('tiles text across the page', async () => {
    const result = await addWatermark(await makeTextPdf(['a']), { text: 'COPY', tile: true, angle: 30 })
    const text = (await pageTexts(result))[0]!
    expect(text.match(/COPY/g)?.length).toBeGreaterThan(5)
  })

  it('puts a single mark in a corner', async () => {
    const result = await addWatermark(await makeTextPdf(['a']), {
      text: 'HI',
      position: 'top-right',
      angle: 0,
    })
    expect((await pageTexts(result))[0]).toContain('HI')
  })

  it('stamps a logo, tiled or not', async () => {
    const source = await makeTextPdf(['a'])
    const single = await addWatermark(source, { image: makePng(20, 10), opacity: 0.5 })
    const tiled = await addWatermark(source, { image: makePng(20, 10), tile: true })
    expect(single.length).toBeGreaterThan(source.length)
    expect(tiled.length).toBeGreaterThan(source.length)
  })

  it('rejects a watermark picture that is not a PNG or JPG', async () => {
    await expect(
      addWatermark(await makeTextPdf(['a']), { image: new Uint8Array([1, 2, 3, 4]) }),
    ).rejects.toMatchObject({ code: 'pdf-watermark-image' })
  })
})

const sheetSizes = async (bytes: Uint8Array) =>
  (await PDFDocument.load(bytes)).getPages().map((page) => {
    const { width, height } = page.getSize()
    return [Math.round(width), Math.round(height)]
  })

describe('nUpPdf', () => {
  it('puts two pages on a landscape A4 sheet', async () => {
    const result = await nUpPdf(await makeTextPdf(['a', 'b', 'c']), { perSheet: 2 })
    expect(await sheetSizes(result)).toEqual([
      [842, 595],
      [842, 595],
    ])
  })

  it('makes a portrait sheet for four pages and keeps only the chosen pages', async () => {
    const result = await nUpPdf(await makeTextPdf(['a', 'b', 'c', 'd', 'e']), {
      perSheet: 4,
      pages: '1-4',
      border: true,
    })
    expect(await sheetSizes(result)).toEqual([[595, 842]])
  })

  it('draws the text of the placed pages', async () => {
    const result = await nUpPdf(await makeTextPdf(['alpha', 'beta']), { perSheet: 2 })
    const text = (await pageTexts(result))[0]!
    expect(text).toContain('alpha')
    expect(text).toContain('beta')
  })

  it('rejects margins that leave no room and counts that are not offered', async () => {
    const source = await makeTextPdf(['a'])
    await expect(nUpPdf(source, { margin: 500 })).rejects.toMatchObject({ code: 'pdf-sheet-margin' })
    await expect(nUpPdf(source, { perSheet: 3 as 2 })).rejects.toMatchObject({ code: 'pdf-n-up' })
  })
})

describe('bookletOrder and bookletPdf', () => {
  it('orders eight pages for folding', () => {
    expect(bookletOrder(8)).toEqual([7, 0, 1, 6, 5, 2, 3, 4])
  })

  it('pads to a multiple of four with blanks', () => {
    expect(bookletOrder(5)).toEqual([null, 0, 1, null, null, 2, 3, 4])
    expect(bookletOrder(1)).toEqual([null, 0, null, null])
  })

  it('makes two landscape sides per sheet of four pages', async () => {
    const result = await bookletPdf(await makeTextPdf(['a', 'b', 'c', 'd']))
    expect(await sheetSizes(result)).toEqual([
      [842, 595],
      [842, 595],
    ])
    const text = (await pageTexts(result))[0]!
    expect(text.indexOf('d')).toBeLessThan(text.indexOf('a'))
  })
})

describe('flattenPdf', () => {
  it('reports no fields in a plain file and still saves it', async () => {
    const result = await flattenPdf(await makeTextPdf(['a']))
    expect(result.fields).toBe(0)
    expect(await pageTexts(result.bytes)).toEqual(['a'])
  })

  it('turns a form field into page content', async () => {
    const doc = await PDFDocument.create()
    const page = doc.addPage([300, 300])
    const field = doc.getForm().createTextField('name')
    field.setText('Ada')
    field.addToPage(page, { x: 20, y: 200, width: 200, height: 24 })
    const result = await flattenPdf(await doc.save())
    expect(result.fields).toBe(1)
    expect((await PDFDocument.load(result.bytes)).getForm().getFields()).toHaveLength(0)
  })
})
