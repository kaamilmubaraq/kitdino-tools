import { degrees, PDFDocument, StandardFonts } from '@cantoo/pdf-lib'
import { extractPdfText } from '@kitdino/tools/pdf/pdf-text'
import { openPdfjs } from '@kitdino/tools/pdf/shared/pdfjs'
import {
  assembleSearchablePdf,
  averageConfidence,
  joinPageText,
  ocrPages,
  ocrPdfName,
  type PageOcr,
  type PageReader,
  type PageSource,
  pageHasText,
  pagesToRead,
  resolvePdfOcrOptions,
} from './index'

/** A PDF with one page per entry, each showing its text. */
const makeTextPdf = async (texts: readonly string[]) => {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Helvetica)
  for (const text of texts) doc.addPage([300, 400]).drawText(text, { x: 40, y: 300, size: 24, font })
  return doc.save()
}

/** The text of every page, trimmed, read back with pdf.js. */
const pageTexts = async (bytes: Uint8Array) =>
  (await extractPdfText(bytes)).pages.map((page) => page.text.trim())

/** A text-only "overlay" like tesseract makes: a page the size of the picture with words at known spots. */
const makeOverlay = async (size: [number, number], words: { text: string; x: number; y: number }[]) => {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const page = doc.addPage(size)
  for (const word of words) page.drawText(word.text, { x: word.x, y: word.y, size: 20, font })
  return doc.save()
}

const blankPdf = async (pages: number, size: [number, number] = [300, 400], rotate = 0) => {
  const doc = await PDFDocument.create()
  for (let i = 0; i < pages; i++) {
    const page = doc.addPage(size)
    if (rotate) page.setRotation(degrees(rotate))
  }
  return doc.save()
}

const firstItemPosition = async (bytes: Uint8Array, pageNumber: number) => {
  const { doc, close } = await openPdfjs(bytes)
  try {
    const page = await doc.getPage(pageNumber)
    const viewport = page.getViewport({ scale: 1 })
    const content = await page.getTextContent()
    const item = content.items.find((candidate) => 'str' in candidate && candidate.str.trim())
    if (!item || !('transform' in item)) throw new Error('no text')
    const [x, y] = viewport.convertToViewportPoint(item.transform[4]!, item.transform[5]!)
    return { x: Math.round(x), y: Math.round(y), width: viewport.width, height: viewport.height }
  } finally {
    await close()
  }
}

describe('options', () => {
  it('fills in defaults', () => {
    expect(resolvePdfOcrOptions({})).toEqual({
      languages: ['eng'],
      dpi: 200,
      pages: undefined,
      skipTextPages: true,
    })
  })

  it('keeps what was given and ignores a blank page list', () => {
    const options = resolvePdfOcrOptions({
      languages: ['deu', 'eng'],
      dpi: 300,
      pages: '  ',
      skipTextPages: false,
    })
    expect(options).toMatchObject({
      languages: ['deu', 'eng'],
      dpi: 300,
      pages: undefined,
      skipTextPages: false,
    })
  })

  it('rejects bad choices with a friendly message', () => {
    expect(() => resolvePdfOcrOptions({ dpi: 72 as never })).toThrow(/150, 200, 300/)
    expect(() => resolvePdfOcrOptions({ languages: [] })).toThrow(/at least one language/)
    expect(() => resolvePdfOcrOptions({ languages: ['xx'] })).toThrow(/"xx"/)
  })

  it('lists the pages to read, one-based', () => {
    expect(pagesToRead(4, undefined)).toEqual([1, 2, 3, 4])
    expect(pagesToRead(10, '2-3, 9')).toEqual([2, 3, 9])
    expect(() => pagesToRead(3, '5')).toThrow(/Page 5 does not exist/)
  })

  it('tells scans from text pages', () => {
    expect(pageHasText('')).toBe(false)
    expect(pageHasText('  1  ')).toBe(false)
    expect(pageHasText('This page already has plenty of selectable words on it.')).toBe(true)
  })
})

describe('ocrPages', () => {
  const makeSource = (texts: string[]) => {
    const rendered: number[] = []
    const source: PageSource = {
      pageCount: texts.length,
      inspect: async (page) => ({ text: texts[page - 1] ?? '' }),
      render: async (page) => {
        rendered.push(page)
        return new Blob([`page ${page}`])
      },
    }
    return { source, rendered }
  }
  const reader: PageReader = {
    readForPdf: async (image) => ({
      text: `read ${await image.text()}`,
      confidence: 90,
      pdf: new Uint8Array([1]),
    }),
  }

  it('reads scanned pages and leaves text pages alone', async () => {
    const { source, rendered } = makeSource([
      '',
      'A page with a lot of real selectable text in it already.',
      '',
    ])
    const progress: number[] = []
    const done: string[] = []
    const result = await ocrPages(source, reader, {
      pages: [1, 2, 3],
      dpi: 200,
      skipTextPages: true,
      onProgress: (fraction) => progress.push(fraction),
      onPage: (finished, total) => done.push(`${finished}/${total}`),
    })
    expect(rendered).toEqual([1, 3])
    expect(result.map((page) => page.skipped)).toEqual([false, true, false])
    expect(result[0]).toMatchObject({ pageNumber: 1, text: 'read page 1', confidence: 90 })
    expect(result[1]?.overlay).toBeUndefined()
    expect(progress).toEqual([1 / 3, 2 / 3, 1])
    expect(done).toEqual(['1/3', '2/3', '3/3'])
  })

  it('reads every page when asked not to skip', async () => {
    const { source, rendered } = makeSource(['Plenty of selectable text on this one page, really.'])
    await ocrPages(source, reader, { pages: [1], dpi: 150, skipTextPages: false })
    expect(rendered).toEqual([1])
  })

  it('stops when cancelled', async () => {
    const { source, rendered } = makeSource(['', '', ''])
    const controller = new AbortController()
    const slow: PageReader = {
      readForPdf: async (image) => {
        controller.abort()
        return reader.readForPdf(image)
      },
    }
    await expect(
      ocrPages(source, slow, { pages: [1, 2, 3], dpi: 200, skipTextPages: true, signal: controller.signal }),
    ).rejects.toThrow()
    expect(rendered).toEqual([1])
  })
})

describe('assembleSearchablePdf', () => {
  it('makes scanned pages searchable and keeps the page count and size', async () => {
    const original = await blankPdf(2)
    const overlay = await makeOverlay([600, 800], [{ text: 'invoice total', x: 60, y: 700 }])
    const pages: PageOcr[] = [
      { pageNumber: 1, text: 'invoice total', overlay, skipped: false },
      { pageNumber: 2, text: '', skipped: true },
    ]
    const output = await assembleSearchablePdf(original, pages)
    const texts = await pageTexts(output)
    expect(texts[0]).toContain('invoice total')
    expect(texts[1]).toBe('')
    const loaded = await PDFDocument.load(output)
    expect(loaded.getPageCount()).toBe(2)
    expect(loaded.getPage(0).getSize()).toEqual({ width: 300, height: 400 })
  })

  it('keeps the original page content', async () => {
    const original = await makeTextPdf(['the printed page'])
    const overlay = await makeOverlay([600, 800], [{ text: 'hidden words', x: 100, y: 100 }])
    const output = await assembleSearchablePdf(original, [
      { pageNumber: 1, text: '', overlay, skipped: false },
    ])
    const [text = ''] = await pageTexts(output)
    expect(text).toContain('the printed page')
    expect(text).toContain('hidden words')
  })

  it('scales the text layer to the page', async () => {
    const original = await blankPdf(1) // 300 x 400
    // Overlay twice the size: a word at (100, 600) lands at (50, 300) from the bottom-left, 100 from the top.
    const overlay = await makeOverlay([600, 800], [{ text: 'word', x: 100, y: 600 }])
    const output = await assembleSearchablePdf(original, [
      { pageNumber: 1, text: '', overlay, skipped: false },
    ])
    expect(await firstItemPosition(output, 1)).toMatchObject({ x: 50, y: 100, width: 300, height: 400 })
  })

  it('puts text in the right place on rotated pages', async () => {
    // Stored 300 x 400, shown turned 90 degrees clockwise: 400 wide, 300 high.
    const original = await blankPdf(1, [300, 400], 90)
    const overlay = await makeOverlay([800, 600], [{ text: 'turned', x: 80, y: 500 }])
    const output = await assembleSearchablePdf(original, [
      { pageNumber: 1, text: '', overlay, skipped: false },
    ])
    expect(await firstItemPosition(output, 1)).toMatchObject({ x: 40, y: 50, width: 400, height: 300 })
  })

  it('refuses when nothing was read, and reports a missing page', async () => {
    const original = await blankPdf(1)
    await expect(
      assembleSearchablePdf(original, [{ pageNumber: 1, text: '', skipped: true }]),
    ).rejects.toThrow(/no scanned page/)
    const overlay = await makeOverlay([100, 100], [{ text: 'x', x: 1, y: 1 }])
    await expect(
      assembleSearchablePdf(original, [{ pageNumber: 4, text: '', overlay, skipped: false }]),
    ).rejects.toThrow(/Page 4 does not exist/)
  })

  it('rejects a file that is not a PDF', async () => {
    const overlay = await makeOverlay([100, 100], [{ text: 'x', x: 1, y: 1 }])
    await expect(
      assembleSearchablePdf(new Uint8Array([1, 2, 3]), [
        { pageNumber: 1, text: '', overlay, skipped: false },
      ]),
    ).rejects.toThrow(/could not be read/)
  })
})

describe('results', () => {
  const pages: PageOcr[] = [
    { pageNumber: 1, text: 'one', confidence: 80, skipped: false },
    { pageNumber: 2, text: 'two', skipped: true },
    { pageNumber: 3, text: 'three', confidence: 91, skipped: false },
  ]

  it('joins page text, with or without page marks', () => {
    expect(joinPageText(pages)).toBe('one\n\ntwo\n\nthree')
    expect(joinPageText(pages, true)).toBe(
      '--- Page 1 ---\none\n\n--- Page 2 ---\ntwo\n\n--- Page 3 ---\nthree',
    )
    expect(joinPageText([])).toBe('')
  })

  it('averages confidence over pages that were read', () => {
    expect(averageConfidence(pages)).toBe(86)
    expect(averageConfidence([{ pageNumber: 1, text: '', skipped: true }])).toBeUndefined()
  })

  it('names the files', () => {
    expect(ocrPdfName('Scan 2026.PDF', 'pdf')).toBe('Scan 2026-searchable.pdf')
    expect(ocrPdfName('Scan.pdf', 'txt')).toBe('Scan.txt')
    expect(ocrPdfName('', 'pdf')).toBe('document-searchable.pdf')
  })
})
