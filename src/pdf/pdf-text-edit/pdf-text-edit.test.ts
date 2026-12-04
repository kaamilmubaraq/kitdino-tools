import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { PDFDocument, StandardFonts } from '@cantoo/pdf-lib'
import { pageTexts } from '@kitdino/tools/pdf/testing/fixtures'
import { beforeAll, describe, expect, it } from 'vitest'
import {
  applyLineEdits,
  chooseStrategy,
  createTextEditor,
  groupLines,
  readLines,
  standardFontFor,
  type TextEditor,
  type TextRun,
  toTextEdits,
  unsupportedCharacters,
} from './index'

const run = (over: Partial<TextRun>): TextRun => ({
  index: 0,
  text: 'word',
  x: 10,
  y: 10,
  width: 30,
  height: 12,
  fontSize: 12,
  fontName: 'Helvetica',
  fontFlags: 0,
  embedded: false,
  color: '#000000',
  ...over,
})

describe('groupLines', () => {
  it('joins pieces on one baseline into a line, with a space where there is a gap', () => {
    const lines = groupLines([
      run({ index: 1, text: 'world', x: 50, width: 30 }),
      run({ index: 0, text: 'Hello', x: 10, width: 30 }),
    ])
    expect(lines).toHaveLength(1)
    expect(lines[0]?.text).toBe('Hello world')
    expect(lines[0]?.runs.map((piece) => piece.index)).toEqual([0, 1])
  })

  it('keeps lines apart, top to bottom, and does not join a different font or a far piece', () => {
    const lines = groupLines([
      run({ index: 0, text: 'second', y: 40 }),
      run({ index: 1, text: 'first', y: 10 }),
      run({ index: 2, text: 'bold', y: 10, x: 45, fontName: 'Helvetica-Bold' }),
      run({ index: 3, text: 'far', y: 10, x: 300 }),
    ])
    expect(lines.map((line) => line.text)).toEqual(['first', 'bold', 'far', 'second'])
  })

  it('ignores blank pieces and an empty page', () => {
    expect(groupLines([run({ text: '   ' })])).toEqual([])
    expect(groupLines([])).toEqual([])
  })
})

describe('chooseStrategy', () => {
  it('edits in place when the font is not inside the file', () => {
    expect(chooseStrategy('Hello', 'Anything new', false)).toBe('in-place')
  })
  it('edits in place with an embedded font while the letters were already used', () => {
    expect(chooseStrategy('Hello world', 'Hold lower', true)).toBe('in-place')
  })
  it('swaps to a built-in font when an embedded font would need a new letter', () => {
    expect(chooseStrategy('Hello', 'Help', true)).toBe('standard-font')
  })
})

describe('unsupportedCharacters and standardFontFor', () => {
  it('flags letters a built-in font cannot draw, once each', () => {
    expect(unsupportedCharacters('Café €5 – ok')).toEqual([])
    expect(unsupportedCharacters('日本日語')).toEqual(['日', '本', '語'])
  })
  it('picks the closest built-in font', () => {
    expect(standardFontFor('ABCDEF+Arial-BoldMT', 0)).toBe('Helvetica-Bold')
    expect(standardFontFor('Georgia-Italic', 0)).toBe('Times-Italic')
    expect(standardFontFor('Whatever', 1)).toBe('Courier')
  })
})

describe('toTextEdits', () => {
  it('drops a line that was not changed', () => {
    const [line] = groupLines([run({ text: 'same' })])
    expect(toTextEdits([{ page: 0, line: line!, text: 'same' }])).toEqual([])
    expect(toTextEdits([{ page: 0, line: line!, text: 'other' }])[0]?.runIndexes).toEqual([0])
  })
})

describe('editing a real PDF with PDFium', () => {
  let editor: TextEditor
  beforeAll(async () => {
    const wasm = readFileSync(createRequire(import.meta.url).resolve('@embedpdf/pdfium/pdfium.wasm'))
    editor = await createTextEditor(wasm)
  })

  const makePdf = async () => {
    const doc = await PDFDocument.create()
    const helvetica = await doc.embedFont(StandardFonts.Helvetica)
    const page = doc.addPage([300, 400])
    page.drawText('Hello world', { x: 40, y: 300, size: 24, font: helvetica })
    page.drawText('Second line', { x: 40, y: 250, size: 14, font: helvetica })
    return doc.save()
  }

  it('reads each line with its place on the page as shown', async () => {
    const opened = editor.open(await makePdf())
    const lines = readLines(opened, 0)
    opened.close()
    expect(lines.map((line) => line.text)).toEqual(['Hello world', 'Second line'])
    // 24 pt text whose baseline is 300 up from the bottom of a 400 pt page: its top edge is ~100 down.
    expect(lines[0]?.x).toBeGreaterThan(40)
    expect(lines[0]?.x).toBeLessThan(44)
    expect(lines[0]?.y).toBeGreaterThan(80)
    expect(lines[0]?.y).toBeLessThan(105)
    expect(lines[0]?.runs[0]?.fontSize).toBe(24)
  })

  it('changes a line in the file, so the old words are gone', async () => {
    const opened = editor.open(await makePdf())
    const [first] = readLines(opened, 0)
    const { report, bytes } = applyLineEdits(opened, [{ page: 0, line: first!, text: 'Goodbye café' }])
    opened.close()
    expect(report.applied).toBe(1)
    const [text] = await pageTexts(bytes!)
    expect(text).toContain('Goodbye café')
    expect(text).toContain('Second line')
    expect(text).not.toContain('Hello')
  })

  it('redraws a line with a built-in font when asked, keeping size, colour and place', async () => {
    const opened = editor.open(await makePdf())
    const [first] = readLines(opened, 0)
    const { report, bytes } = applyLineEdits(
      opened,
      [{ page: 0, line: first!, text: 'Redrawn line' }],
      () => 'standard-font',
    )
    opened.close()
    expect(report.applied).toBe(1)
    const [text] = await pageTexts(bytes!)
    expect(text).toContain('Redrawn line')
    expect(text).not.toContain('Hello')
    const reopened = editor.open(bytes!)
    const [again] = readLines(reopened, 0)
    reopened.close()
    expect(again?.runs[0]?.fontSize).toBe(24)
    expect(again?.x).toBeCloseTo(first!.x, 0)
    expect(again?.y).toBeCloseTo(first!.y, 0)
  })

  it('says why a line could not be redrawn when its letters have no built-in shape', async () => {
    const opened = editor.open(await makePdf())
    const [first] = readLines(opened, 0)
    const { report } = applyLineEdits(
      opened,
      [{ page: 0, line: first!, text: '日本語' }],
      () => 'standard-font',
    )
    opened.close()
    expect(report.applied).toBe(0)
    expect(report.skipped[0]?.reason).toMatch(/cannot draw/)
  })

  it('keeps the line where it was', async () => {
    const opened = editor.open(await makePdf())
    const [first] = readLines(opened, 0)
    const { bytes } = applyLineEdits(opened, [{ page: 0, line: first!, text: 'Hello again' }])
    opened.close()
    const reopened = editor.open(bytes!)
    const [again] = readLines(reopened, 0)
    reopened.close()
    expect(again?.text).toBe('Hello again')
    expect(again?.x).toBeCloseTo(first!.x, 0)
    expect(again?.y).toBeCloseTo(first!.y, 0)
  })

  it('skips a change when the line is no longer what was read', async () => {
    const opened = editor.open(await makePdf())
    const [first] = readLines(opened, 0)
    const stale = { ...first!, text: 'Something else', runs: first!.runs }
    const { report, bytes } = applyLineEdits(opened, [{ page: 0, line: stale, text: 'x' }])
    opened.close()
    expect(report.applied).toBe(0)
    expect(report.skipped[0]?.reason).toMatch(/changed/)
    expect(bytes).toBeUndefined()
  })

  it('refuses a file that is not a PDF', () => {
    expect(() => editor.open(new TextEncoder().encode('not a pdf'))).toThrow(/could not be read/)
  })
})
