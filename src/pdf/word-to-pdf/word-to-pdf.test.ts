import { PDFDocument } from '@cantoo/pdf-lib'
import { ToolError } from '@kitdino/tools/shared/errors'
import {
  AlignmentType,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
} from 'docx'
import {
  checkDocx,
  DEFAULT_OPTIONS,
  htmlToBlocks,
  isWinAnsi,
  type ParagraphBlock,
  pageGeometry,
  pdfName,
  printDocument,
  resolveOptions,
  runsText,
  toDrawable,
} from './index'
import { columnWidths, layoutDocument, type Measure } from './layout'
import { convertDocx, docxToHtml } from './web'

/** Every character is half the font size wide: easy to reason about. */
const measure: Measure = (text, _bold, _italic, size) => text.length * size * 0.5

const paragraphs = (html: string): ParagraphBlock[] =>
  htmlToBlocks(html).blocks.filter((block): block is ParagraphBlock => block.kind === 'paragraph')

describe('options', () => {
  it('uses defaults and clamps the text size', () => {
    expect(resolveOptions()).toEqual(DEFAULT_OPTIONS)
    expect(resolveOptions({ fontSize: 99 }).fontSize).toBe(18)
    expect(resolveOptions({ fontSize: 2 }).fontSize).toBe(8)
  })

  it('rejects values that make no sense', () => {
    expect(() => resolveOptions({ pageSize: 'a0' as never })).toThrow(ToolError)
    expect(() => resolveOptions({ font: 'comic' as never })).toThrow(ToolError)
    expect(() => resolveOptions({ margins: 'huge' as never })).toThrow(ToolError)
    expect(() => resolveOptions({ fontSize: Number.NaN })).toThrow(ToolError)
  })

  it('gives page sizes in points', () => {
    expect(pageGeometry(resolveOptions({ pageSize: 'letter', margins: 'narrow' }))).toEqual({
      pageWidth: 612,
      pageHeight: 792,
      margin: 36,
    })
  })
})

describe('checkDocx', () => {
  it('accepts a ZIP', () => {
    expect(() => checkDocx(new Uint8Array([0x50, 0x4b, 3, 4]))).not.toThrow()
  })

  it('names the old .doc format and other bad files', () => {
    expect(() => checkDocx(new Uint8Array([0xd0, 0xcf, 0x11, 0xe0]))).toThrow(/old Word file/)
    expect(() => checkDocx(new Uint8Array([1, 2, 3]))).toThrow(/does not look like/)
    expect(() => checkDocx(new Uint8Array(0))).toThrow(/empty/)
  })

  it('names the PDF after the document', () => {
    expect(pdfName('My essay.docx')).toBe('My essay.pdf')
    expect(pdfName('.docx')).toBe('document.pdf')
  })
})

describe('characters', () => {
  it('knows what the standard fonts can draw', () => {
    expect(isWinAnsi(0x41)).toBe(true)
    expect(isWinAnsi(0xe9)).toBe(true)
    expect(isWinAnsi(0x2019)).toBe(true)
    expect(isWinAnsi(0x20ac)).toBe(true)
    expect(isWinAnsi(0x65e5)).toBe(false)
    expect(isWinAnsi(0x0627)).toBe(false)
  })

  it('swaps look-alikes, removes invisible characters and reports the rest', () => {
    const missing = new Set<string>()
    expect(toDrawable('a‑b​c→d', missing)).toBe('a-bc->d')
    expect(toDrawable('日本', missing)).toBe('??')
    expect([...missing]).toEqual(['日', '本'])
  })
})

describe('htmlToBlocks', () => {
  it('reads headings, styled text and links', () => {
    const [heading, body] = paragraphs(
      '<h2>Title</h2><p>Plain <strong>bold</strong> <em>slanted</em> <a href="https://example.com">link</a></p>',
    )
    expect(heading).toMatchObject({ level: 2, depth: 0 })
    expect(runsText(body?.runs ?? [])).toBe('Plain bold slanted link')
    expect(body?.runs.find((run) => run.bold)?.text).toBe('bold')
    expect(body?.runs.find((run) => run.italic)?.text).toBe('slanted')
    expect(body?.runs.find((run) => run.link)?.link).toBe('https://example.com')
  })

  it('drops links that are not web addresses', () => {
    const [body] = paragraphs('<p><a href="javascript:alert(1)">x</a></p>')
    expect(body?.runs[0]?.link).toBeUndefined()
  })

  it('numbers ordered lists and nests lists', () => {
    const items = paragraphs('<ol><li>One<ul><li>Inner</li></ul></li><li>Two</li></ol>')
    expect(items.map((item) => [item.marker, item.depth, runsText(item.runs)])).toEqual([
      ['1.', 1, 'One'],
      ['•', 2, 'Inner'],
      ['2.', 1, 'Two'],
    ])
  })

  it('reads tables with header cells, colspan and rowspan', () => {
    const { blocks } = htmlToBlocks(
      '<table><tr><th colspan="2">Head</th></tr><tr><td rowspan="2">A</td><td>B</td></tr><tr><td>C</td></tr></table>',
    )
    const table = blocks[0]
    expect(table?.kind).toBe('table')
    if (table?.kind !== 'table') return
    expect(table.rows).toHaveLength(3)
    expect(table.rows[0]?.cells[0]).toMatchObject({ header: true, colSpan: 2 })
    expect(table.rows[2]?.skipped).toEqual([0])
  })

  it('keeps pictures as their own blocks and page breaks', () => {
    const { blocks } = htmlToBlocks(
      '<p>Before<img src="data:image/png;base64,AAAA" alt="pic"/></p><hr class="page-break"/>',
    )
    expect(blocks.map((block) => block.kind)).toEqual(['paragraph', 'image', 'pagebreak'])
  })

  it('reports characters it cannot draw and gives an empty list for empty HTML', () => {
    expect(htmlToBlocks('<p>こんにちは</p>').missing).toEqual(['こ', 'ん', 'に', 'ち', 'は'])
    expect(htmlToBlocks('').blocks).toEqual([])
    expect(htmlToBlocks('<p>   </p>').blocks).toEqual([])
  })
})

describe('layout', () => {
  const options = resolveOptions()
  const geometry = pageGeometry(options)

  it('wraps long paragraphs and starts new pages', () => {
    const long = `<p>${'word '.repeat(4000)}</p>`
    const { pages } = layoutDocument(htmlToBlocks(long).blocks, geometry, options, measure)
    expect(pages.length).toBeGreaterThan(1)
    for (const page of pages) {
      for (const command of page) {
        if (command.kind !== 'text') continue
        expect(command.y).toBeLessThanOrEqual(geometry.pageHeight - geometry.margin + 1)
        expect(command.x + command.text.length * options.fontSize * 0.5).toBeLessThanOrEqual(
          geometry.pageWidth - geometry.margin + 1,
        )
      }
    }
  })

  it('cuts a word wider than the line', () => {
    const { pages } = layoutDocument(
      htmlToBlocks(`<p>${'x'.repeat(500)}</p>`).blocks,
      geometry,
      options,
      measure,
    )
    expect(pages[0]?.filter((command) => command.kind === 'text').length).toBeGreaterThan(1)
  })

  it('gives an empty document one blank page', () => {
    expect(layoutDocument([], geometry, options, measure).pages).toEqual([[]])
  })

  it('moves a page break to a new page only when the page has content', () => {
    const { pages } = layoutDocument(
      htmlToBlocks('<p>A</p><hr class="page-break"/><p>B</p>').blocks,
      geometry,
      options,
      measure,
    )
    expect(pages).toHaveLength(2)
    const first = layoutDocument(
      htmlToBlocks('<hr class="page-break"/><p>B</p>').blocks,
      geometry,
      options,
      measure,
    )
    expect(first.pages).toHaveLength(1)
  })

  it('shares table width by content and keeps it inside the margins', () => {
    const { blocks } = htmlToBlocks('<table><tr><td>a</td><td>a much longer cell of text</td></tr></table>')
    const table = blocks[0]
    if (table?.kind !== 'table') throw new Error('expected a table')
    const widths = columnWidths(table, 400, 11, measure)
    expect(widths[1]).toBeGreaterThan(widths[0] ?? 0)
    expect(widths.reduce((a, b) => a + b, 0)).toBeCloseTo(400)
  })

  it('draws list markers left of the text', () => {
    const { pages } = layoutDocument(
      htmlToBlocks('<ul><li>Item</li></ul>').blocks,
      geometry,
      options,
      measure,
    )
    const texts = (pages[0] ?? []).filter((command) => command.kind === 'text')
    expect(texts.map((command) => command.kind === 'text' && command.text)).toEqual(['•', 'Item'])
    const [marker, text] = texts
    expect(marker && text && marker.kind === 'text' && text.kind === 'text' && marker.x < text.x).toBe(true)
  })
})

describe('print route', () => {
  it('builds a page with paper size, margins and escaped title', () => {
    const page = printDocument(
      '<p>Hi</p>',
      'A <b> & "c"',
      resolveOptions({ pageSize: 'letter', font: 'serif' }),
    )
    expect(page).toContain('size:letter')
    expect(page).toContain('margin:72pt')
    expect(page).toContain('<title>A &lt;b&gt; &amp; &quot;c&quot;</title>')
    expect(page).toContain('Times')
  })
})

describe('convertDocx', { timeout: 30_000 }, () => {
  const build = async () => {
    const doc = new Document({
      numbering: {
        config: [
          {
            reference: 'list',
            levels: [{ level: 0, format: 'decimal', text: '%1.', alignment: AlignmentType.START }],
          },
        ],
      },
      sections: [
        {
          children: [
            new Paragraph({ text: 'Quarterly report', heading: HeadingLevel.HEADING_1 }),
            new Paragraph({
              children: [
                new TextRun('Plain, '),
                new TextRun({ text: 'bold', bold: true }),
                new TextRun(' and '),
                new TextRun({ text: 'italic', italics: true }),
                new TextRun(' with a '),
                new ExternalHyperlink({ link: 'https://example.com', children: [new TextRun('link')] }),
                new TextRun('.'),
              ],
            }),
            new Paragraph({ text: 'First point', bullet: { level: 0 } }),
            new Paragraph({ text: 'Second point', bullet: { level: 0 } }),
            new Paragraph({ text: 'Step one', numbering: { reference: 'list', level: 0 } }),
            new Table({
              rows: [
                new TableRow({
                  children: ['Name', 'Value'].map(
                    (text) => new TableCell({ children: [new Paragraph(text)] }),
                  ),
                }),
                new TableRow({
                  children: ['Alpha', '42'].map((text) => new TableCell({ children: [new Paragraph(text)] })),
                }),
              ],
            }),
            ...Array.from(
              { length: 120 },
              (_, i) => new Paragraph(`Filler paragraph number ${i} to run onto a second page.`),
            ),
          ],
        },
      ],
    })
    return new Uint8Array(await Packer.toBuffer(doc))
  }

  it('turns Word into HTML with headings, lists, links and tables', async () => {
    const { html } = await docxToHtml(await build())
    expect(html).toContain('<h1>Quarterly report</h1>')
    expect(html).toContain('<strong>bold</strong>')
    expect(html).toContain('href="https://example.com"')
    expect(html).toContain('<ul>')
    expect(html).toContain('<table>')
  })

  it('writes a PDF with several pages', async () => {
    const result = await convertDocx(await build())
    expect(result.pages).toBeGreaterThan(1)
    expect(result.missing).toEqual([])
    const pdf = await PDFDocument.load(result.pdf)
    expect(pdf.getPageCount()).toBe(result.pages)
    expect(new TextDecoder().decode(result.pdf.slice(0, 5))).toBe('%PDF-')
  })

  it('reports progress and honours the page size', async () => {
    const seen: number[] = []
    const result = await convertDocx(
      await build(),
      { pageSize: 'letter' },
      { onProgress: (value) => seen.push(value) },
    )
    expect(seen.at(-1)).toBe(1)
    const pdf = await PDFDocument.load(result.pdf)
    expect(pdf.getPage(0).getWidth()).toBe(612)
  })

  it('stops when cancelled', async () => {
    const controller = new AbortController()
    controller.abort()
    await expect(convertDocx(await build(), {}, { signal: controller.signal })).rejects.toThrow()
  })

  it('rejects files that are not Word documents', async () => {
    await expect(convertDocx(new TextEncoder().encode('hello'))).rejects.toThrow(ToolError)
    await expect(convertDocx(new Uint8Array([0x50, 0x4b, 3, 4, 0, 0]))).rejects.toThrow(/could not read/)
  })
})
