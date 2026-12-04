import { PDFDocument, StandardFonts } from '@cantoo/pdf-lib'
import { runQpdf } from '@kitdino/tools/pdf/shared/qpdf'
import { makePng, makeTextPdf } from '@kitdino/tools/pdf/testing/fixtures'
import { ToolError } from '@kitdino/tools/shared/errors'
import { unzipSync } from 'fflate'
import { convertPdfToDocx } from './index'
import { analyzePages, type PageInput, type TextPiece } from './layout'
import { encodePng } from './png'

/** What to draw: text at a place, in a font and size. */
interface Draw {
  text: string
  x: number
  y: number
  size?: number
  bold?: boolean
}

async function makePdf(
  pages: Draw[][],
  image?: { png: Uint8Array; x: number; y: number; w: number; h: number },
) {
  const doc = await PDFDocument.create()
  const regular = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)
  for (const [index, draws] of pages.entries()) {
    const page = doc.addPage([500, 700])
    for (const draw of draws) {
      page.drawText(draw.text, {
        x: draw.x,
        y: draw.y,
        size: draw.size ?? 11,
        font: draw.bold ? bold : regular,
      })
    }
    if (image && index === 0) {
      page.drawImage(await doc.embedPng(image.png), {
        x: image.x,
        y: image.y,
        width: image.w,
        height: image.h,
      })
    }
  }
  return doc.save()
}

/** Lines of 11 pt body text, 14 pt apart, from the top. */
const body = (lines: string[], top = 600, x = 50): Draw[] =>
  lines.map((text, index) => ({ text, x, y: top - index * 14 }))

async function documentXml(bytes: Uint8Array | null): Promise<string> {
  expect(bytes).not.toBeNull()
  const files = unzipSync(bytes!)
  return new TextDecoder().decode(files['word/document.xml'])
}

const piece = (text: string, x: number, y: number, size = 11, extra: Partial<TextPiece> = {}): TextPiece => ({
  text,
  x,
  y,
  width: text.length * size * 0.5,
  size,
  ...extra,
})

const page = (pieces: TextPiece[], pageNumber = 1): PageInput => ({
  pageNumber,
  width: 500,
  height: 700,
  pieces,
  images: [],
})

describe('analyzePages (layout)', () => {
  it('turns a bigger line into a heading and keeps body text as a paragraph', () => {
    const model = analyzePages([
      page([
        piece('Annual report', 50, 640, 24),
        piece('This is the first line of the text', 50, 600),
        piece('and it carries on here.', 50, 586),
        piece('Section two', 50, 540, 16),
        piece('More body text follows here.', 50, 510),
      ]),
    ])
    const types = model.blocks.map((entry) => entry.block.type)
    expect(types).toEqual(['heading', 'paragraph', 'heading', 'paragraph'])
    const [h1, , h2] = model.blocks.map((entry) => entry.block)
    expect(h1).toMatchObject({ type: 'heading', level: 1 })
    expect(h2).toMatchObject({ type: 'heading', level: 2 })
    expect(model.bodySize).toBe(11)
  })

  it('merges wrapped lines into one paragraph and rejoins hyphenated words', () => {
    const model = analyzePages([
      page([
        piece('The quick brown fox jumps over the lazy do-', 50, 600),
        piece('gs and then runs away.', 50, 586),
        piece('A new paragraph starts after a gap.', 50, 540),
      ]),
    ])
    const paragraphs = model.blocks.flatMap((entry) =>
      entry.block.type === 'paragraph' ? [entry.block.runs.map((run) => run.text).join('')] : [],
    )
    expect(paragraphs).toEqual([
      'The quick brown fox jumps over the lazy dogs and then runs away.',
      'A new paragraph starts after a gap.',
    ])
  })

  it('finds bullet and numbered lists, with wrapped items', () => {
    const model = analyzePages([
      page([
        piece('• first thing', 50, 600),
        piece('• second thing that is long', 50, 586),
        piece('and wraps here', 66, 572),
        piece('1. step one', 50, 530),
        piece('2. step two', 50, 516),
      ]),
    ])
    const items = model.blocks.flatMap((entry) =>
      entry.block.type === 'list-item'
        ? [[entry.block.ordered, entry.block.runs.map((run) => run.text).join('')]]
        : [],
    )
    expect(items).toEqual([
      [false, 'first thing'],
      [false, 'second thing that is long and wraps here'],
      [true, 'step one'],
      [true, 'step two'],
    ])
    expect(model.stats.listItems).toBe(4)
  })

  it('finds a table when lines split into the same columns', () => {
    const model = analyzePages([
      page([
        piece('Item', 50, 600),
        piece('Qty', 200, 600),
        piece('Price', 300, 600),
        piece('Apples', 50, 584),
        piece('12', 200, 584),
        piece('3.50', 300, 584),
        piece('Pears', 50, 568),
        piece('7', 200, 568),
        piece('2.10', 300, 568),
      ]),
    ])
    expect(model.blocks).toHaveLength(1)
    expect(model.blocks[0]?.block).toEqual({
      type: 'table',
      rows: [
        ['Item', 'Qty', 'Price'],
        ['Apples', '12', '3.50'],
        ['Pears', '7', '2.10'],
      ],
    })
  })

  it('does not turn two columns of sentences into a table', () => {
    const model = analyzePages([
      page([
        piece('The left column has a sentence that is rather long.', 50, 600),
        piece('The right column has another long sentence too.', 280, 600),
        piece('The left column continues with more words here.', 50, 586),
        piece('The right column continues with more words here.', 280, 586),
      ]),
    ])
    expect(model.stats.tables).toBe(0)
  })

  it('leaves out headers and page numbers repeated on most pages', () => {
    const pages = [1, 2, 3, 4].map((n) =>
      page(
        [
          piece('ACME confidential', 50, 680),
          piece(`Body text of page ${n} is here.`, 50, 400),
          piece(String(n), 240, 20),
        ],
        n,
      ),
    )
    const model = analyzePages(pages)
    expect(model.stats.headersRemoved).toBe(8)
    expect(model.blocks).toHaveLength(4)
  })

  it('uses bold lines of body size as small headings', () => {
    const model = analyzePages([
      page([
        piece('Methods', 50, 600, 11, { bold: true }),
        piece('We measured the samples in a dry room.', 50, 570),
        piece('Then we wrote the numbers down on paper.', 50, 556),
      ]),
    ])
    expect(model.blocks[0]?.block).toMatchObject({ type: 'heading', level: 3 })
  })
})

describe('encodePng', () => {
  it('writes a PNG file header', () => {
    const png = encodePng(2, 2, 3, new Uint8Array(12))
    expect([...png.slice(0, 8)]).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  })
})

describe('convertPdfToDocx', () => {
  it('makes a .docx with the text, headings and lists of the PDF', async () => {
    const pdf = await makePdf([
      [
        { text: 'My Title', x: 50, y: 640, size: 26, bold: true },
        ...body(['A first paragraph of ordinary text', 'that runs onto a second line.']),
        { text: 'A subheading', x: 50, y: 540, size: 16, bold: true },
        { text: '- apples', x: 50, y: 510 },
        { text: '- oranges', x: 50, y: 496 },
      ],
    ])
    const result = await convertPdfToDocx(pdf)
    expect(result.hasText).toBe(true)
    expect(result.pagesConverted).toBe(1)
    expect(result.stats.headings).toBe(2)
    expect(result.stats.listItems).toBe(2)
    const xml = await documentXml(result.bytes)
    expect(xml).toContain('My Title')
    expect(xml).toContain('A first paragraph of ordinary text that runs onto a second line.')
    expect(xml).toContain('w:val="Heading1"')
    expect(xml).toContain('w:val="Heading2"')
    expect(xml).toContain('apples')
    const files = unzipSync(result.bytes!)
    expect(Object.keys(files)).toContain('word/numbering.xml')
    expect(Object.keys(files)).toContain('[Content_Types].xml')
  })

  it('builds a Word table from an aligned grid', async () => {
    const pdf = await makePdf([
      [
        { text: 'Name', x: 50, y: 600 },
        { text: 'Score', x: 250, y: 600 },
        { text: 'Ana', x: 50, y: 584 },
        { text: '91', x: 250, y: 584 },
        { text: 'Ben', x: 50, y: 568 },
        { text: '78', x: 250, y: 568 },
      ],
    ])
    const result = await convertPdfToDocx(pdf)
    expect(result.stats.tables).toBe(1)
    const xml = await documentXml(result.bytes)
    expect(xml).toContain('<w:tbl>')
    expect(xml).toContain('Ana')
  })

  it('puts each PDF page on its own Word page, unless asked not to', async () => {
    const pdf = await makePdf([body(['page one text here']), body(['page two text here'])])
    const withBreaks = await documentXml((await convertPdfToDocx(pdf)).bytes)
    expect(withBreaks).toContain('w:pageBreakBefore')
    const without = await documentXml((await convertPdfToDocx(pdf, { keepPageBreaks: false })).bytes)
    expect(without).not.toContain('w:pageBreakBefore')
  })

  it('converts only the pages asked for', async () => {
    const pdf = await makeTextPdf(['alpha page', 'bravo page', 'charlie page'])
    const result = await convertPdfToDocx(pdf, { pages: '2-3' })
    expect(result.pageCount).toBe(3)
    expect(result.pagesConverted).toBe(2)
    const xml = await documentXml(result.bytes)
    expect(xml).not.toContain('alpha')
    expect(xml).toContain('bravo')
    expect(xml).toContain('charlie')
  })

  it('reports a scanned (textless) PDF so the page can suggest OCR', async () => {
    const doc = await PDFDocument.create()
    const page = doc.addPage([300, 400])
    page.drawImage(await doc.embedPng(makePng(40, 40)), { x: 20, y: 20, width: 260, height: 360 })
    const result = await convertPdfToDocx(await doc.save())
    expect(result.hasText).toBe(false)
    expect(result.bytes).toBeNull()
  })

  it('carries over a picture (or says it skipped it)', async () => {
    const pdf = await makePdf([body(['Text above the picture.'])], {
      png: makePng(60, 40),
      x: 50,
      y: 300,
      w: 200,
      h: 130,
    })
    const result = await convertPdfToDocx(pdf)
    expect(result.imagesIncluded + result.imagesSkipped).toBe(1)
    if (result.imagesIncluded === 1) {
      const files = unzipSync(result.bytes!)
      expect(Object.keys(files).some((name) => name.startsWith('word/media/'))).toBe(true)
    }
    const without = await convertPdfToDocx(pdf, { includeImages: false })
    expect(without.imagesIncluded).toBe(0)
    expect(without.imagesSkipped).toBe(0)
  })

  it('stops when aborted', async () => {
    const controller = new AbortController()
    controller.abort()
    await expect(convertPdfToDocx(await makeTextPdf(['a']), { signal: controller.signal })).rejects.toThrow()
  })

  it('explains a file that is not a PDF', async () => {
    await expect(convertPdfToDocx(new Uint8Array([1, 2, 3, 4]))).rejects.toBeInstanceOf(ToolError)
  })

  it('reads bold from the real font name', async () => {
    const pdf = await makePdf([
      [
        { text: 'Methods', x: 50, y: 600, bold: true },
        ...body(['We measured the samples in a dry room.', 'Then we wrote the numbers on paper.'], 570),
      ],
    ])
    const result = await convertPdfToDocx(pdf)
    expect(result.stats.headings).toBe(1)
    expect(await documentXml(result.bytes)).toContain('w:val="Heading3"')
  })

  it('asks for the password of an encrypted PDF', async () => {
    const encrypted = await runQpdf(await makeTextPdf(['secret']), {
      args: (input, output) => ['--encrypt', 'open', 'open', '256', '--', input, output],
    })
    await expect(convertPdfToDocx(encrypted)).rejects.toMatchObject({ code: 'pdf-encrypted' })
    expect((await convertPdfToDocx(encrypted, { password: 'open' })).hasText).toBe(true)
  })
})
