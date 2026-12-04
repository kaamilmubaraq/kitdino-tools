/**
 * word-to-pdf layout: places blocks (paragraphs, lists, tables, pictures) on pages and returns drawing commands.
 * Pure: it measures text through a function you give it, so it is tested without a PDF library, and `web.ts`
 * passes in the real font metrics.
 *
 * Coordinates are in PDF points from the top left of the page; `web.ts` flips them when it draws.
 */

import type { Block, DocxOptions, PageGeometry, ParagraphBlock, Run, TableBlock } from './index'

/** Width in points of a piece of text at a size, in the bold or italic version of the chosen font. */
export type Measure = (text: string, bold: boolean, italic: boolean, size: number) => number

export type Command =
  | {
      kind: 'text'
      x: number
      /** The baseline. */
      y: number
      text: string
      size: number
      bold: boolean
      italic: boolean
      underline: boolean
      strike: boolean
      link?: string
    }
  | { kind: 'line'; x1: number; y1: number; x2: number; y2: number; width: number; grey: number }
  | { kind: 'rect'; x: number; y: number; width: number; height: number; fill: number }
  | { kind: 'image'; x: number; y: number; width: number; height: number; src: string }

export interface LaidOut {
  /** One list of drawing commands per page. */
  pages: Command[][]
}

const HEADING_SCALE = [1, 2, 1.55, 1.3, 1.15, 1.05, 1]
const LINE_HEIGHT = 1.3
const ASCENT = 1.0
const LIST_STEP = 20
const CELL_PAD = 4
const SCRIPT_SCALE = 0.65

interface Atom {
  text: string
  size: number
  bold: boolean
  italic: boolean
  underline: boolean
  strike: boolean
  raise: number
  link: string | undefined
  space: boolean
  width: number
}

interface Line {
  /** Text pieces already placed along the line, x counted from the paragraph's text start. */
  pieces: { x: number; atom: Atom }[]
  height: number
  /** Distance from the top of the line to its baseline. */
  baseline: number
  /** A list marker drawn at the left of this line, if any. */
  marker?: { text: string; size: number; bold: boolean }
}

interface Flow {
  lines: Line[]
  /** Where the text starts, from the left edge of the available width. */
  textStart: number
  spaceBefore: number
  spaceAfter: number
}

const atomsOf = (paragraph: ParagraphBlock, baseSize: number, measure: Measure): Atom[] => {
  const heading = paragraph.level > 0
  const scale = HEADING_SCALE[paragraph.level] ?? 1
  const atoms: Atom[] = []
  for (const run of paragraph.runs) {
    const script = run.script
    const size = baseSize * scale * (script ? SCRIPT_SCALE : 1)
    const bold = heading || !!run.bold
    for (const part of run.text.split(/(\n| +)/)) {
      if (part === '') continue
      const atom: Atom = {
        text: part === '\n' ? '\n' : part,
        size,
        bold,
        italic: !!run.italic,
        underline: !!run.underline,
        strike: !!run.strike,
        raise: script === 'sup' ? baseSize * scale * 0.35 : script === 'sub' ? -baseSize * scale * 0.15 : 0,
        link: run.link,
        space: part !== '\n' && part.trim() === '',
        width: 0,
      }
      atom.width = part === '\n' ? 0 : measure(part, bold, atom.italic, size)
      atoms.push(atom)
    }
  }
  return atoms
}

/** Cuts a word that is wider than the line into pieces that fit. */
const splitWord = (atom: Atom, width: number, measure: Measure): Atom[] => {
  const pieces: Atom[] = []
  let current = ''
  for (const char of atom.text) {
    const next = current + char
    if (current && measure(next, atom.bold, atom.italic, atom.size) > width) {
      pieces.push({ ...atom, text: current, width: measure(current, atom.bold, atom.italic, atom.size) })
      current = char
    } else current = next
  }
  if (current)
    pieces.push({ ...atom, text: current, width: measure(current, atom.bold, atom.italic, atom.size) })
  return pieces
}

const buildLine = (atoms: Atom[], baseSize: number): Line => {
  let x = 0
  const pieces: Line['pieces'] = []
  for (const atom of atoms) {
    pieces.push({ x, atom })
    x += atom.width
  }
  const size = Math.max(
    baseSize,
    ...atoms.filter((atom) => !atom.space && atom.raise === 0).map((atom) => atom.size),
  )
  return { pieces, height: size * LINE_HEIGHT, baseline: size * ASCENT }
}

/** Breaks a paragraph into lines no wider than `width`. */
const flowParagraph = (
  paragraph: ParagraphBlock,
  width: number,
  baseSize: number,
  measure: Measure,
): Flow => {
  const scale = HEADING_SCALE[paragraph.level] ?? 1
  const size = baseSize * scale
  const markerGap = paragraph.marker
    ? Math.max(LIST_STEP, measure(paragraph.marker, false, false, size) + 6)
    : 0
  const textStart = Math.max(0, paragraph.depth - 1) * LIST_STEP + (paragraph.depth > 0 ? markerGap : 0)
  const room = Math.max(40, width - textStart)

  const lines: Line[] = []
  let current: Atom[] = []
  let used = 0
  const finish = () => {
    while (current.length && current[current.length - 1]?.space) current.pop()
    lines.push(buildLine(current, size))
    current = []
    used = 0
  }

  for (const atom of atomsOf(paragraph, baseSize, measure)) {
    if (atom.text === '\n') {
      finish()
      continue
    }
    if (atom.space) {
      if (current.length) {
        current.push(atom)
        used += atom.width
      }
      continue
    }
    const parts = atom.width > room ? splitWord(atom, room, measure) : [atom]
    for (const part of parts) {
      if (used + part.width > room && current.some((item) => !item.space)) finish()
      current.push(part)
      used += part.width
    }
  }
  if (current.length || lines.length === 0) finish()

  const first = lines[0]
  if (paragraph.marker && first) first.marker = { text: paragraph.marker, size, bold: paragraph.level > 0 }
  const heading = paragraph.level > 0
  return {
    lines,
    textStart,
    spaceBefore: heading ? size * 0.7 : 0,
    spaceAfter: heading ? size * 0.35 : paragraph.depth > 0 ? size * 0.25 : size * 0.6,
  }
}

/* ---------------------------------------------------------------------------------------------
 * Pages
 * ------------------------------------------------------------------------------------------- */

class Pager {
  readonly pages: Command[][] = [[]]
  y: number
  readonly top: number
  readonly bottom: number
  readonly left: number
  readonly width: number

  constructor(geometry: PageGeometry) {
    this.top = geometry.margin
    this.bottom = geometry.pageHeight - geometry.margin
    this.left = geometry.margin
    this.width = geometry.pageWidth - 2 * geometry.margin
    this.y = this.top
  }

  get commands(): Command[] {
    return this.pages[this.pages.length - 1] as Command[]
  }

  get atTop(): boolean {
    return this.y === this.top
  }

  newPage(): void {
    this.pages.push([])
    this.y = this.top
  }

  /** Starts a new page unless `height` still fits here. A page that is already empty is never left empty. */
  ensure(height: number): void {
    if (this.y + height > this.bottom && !this.atTop) this.newPage()
  }
}

const textCommands = (line: Line, x: number, top: number, markerX = x): Command[] => {
  const commands: Command[] = []
  const baseline = top + line.baseline
  // Neighbouring pieces with the same look become one text command, so the PDF keeps words together for search and copy.
  let group: { atom: Atom; x: number; text: string } | undefined
  const flush = () => {
    if (!group) return
    const { atom } = group
    commands.push({
      kind: 'text',
      x: group.x,
      y: baseline - atom.raise,
      text: group.text,
      size: atom.size,
      bold: atom.bold,
      italic: atom.italic,
      underline: atom.underline,
      strike: atom.strike,
      ...(atom.link && { link: atom.link }),
    })
    group = undefined
  }
  for (const { x: offset, atom } of line.pieces) {
    const same =
      group &&
      group.atom.size === atom.size &&
      group.atom.bold === atom.bold &&
      group.atom.italic === atom.italic &&
      group.atom.underline === atom.underline &&
      group.atom.strike === atom.strike &&
      group.atom.raise === atom.raise &&
      group.atom.link === atom.link
    if (same && group) group.text += atom.text
    else {
      flush()
      group = { atom, x: x + offset, text: atom.text }
    }
  }
  flush()
  if (line.marker) {
    commands.unshift({
      kind: 'text',
      x: markerX,
      y: baseline,
      text: line.marker.text,
      size: line.marker.size,
      bold: line.marker.bold,
      italic: false,
      underline: false,
      strike: false,
    })
  }
  return commands
}

const placeParagraph = (
  pager: Pager,
  paragraph: ParagraphBlock,
  baseSize: number,
  measure: Measure,
): void => {
  const flow = flowParagraph(paragraph, pager.width, baseSize, measure)
  const heading = paragraph.level > 0
  const firstHeight = flow.lines[0]?.height ?? 0
  const second = flow.lines[1]?.height ?? 0
  // A heading stays with the line after it: it needs room for itself and the first two lines of the next paragraph.
  pager.ensure(
    (pager.atTop ? 0 : flow.spaceBefore) + firstHeight + (heading ? second + baseSize * LINE_HEIGHT * 2 : 0),
  )
  if (!pager.atTop) pager.y += flow.spaceBefore
  const markerX = pager.left + Math.max(0, paragraph.depth - 1) * LIST_STEP
  for (const line of flow.lines) {
    if (pager.y + line.height > pager.bottom && !pager.atTop) pager.newPage()
    pager.commands.push(...textCommands(line, pager.left + flow.textStart, pager.y, markerX))
    pager.y += line.height
  }
  pager.y += flow.spaceAfter
}

const placeImage = (pager: Pager, block: Extract<Block, { kind: 'image' }>): void => {
  if (!(block.width > 0 && block.height > 0)) return
  let width = block.width * 0.75
  let height = block.height * 0.75
  const maxHeight = pager.bottom - pager.top
  const scale = Math.min(1, pager.width / width, maxHeight / height)
  width *= scale
  height *= scale
  pager.ensure(height)
  pager.commands.push({ kind: 'image', x: pager.left, y: pager.y, width, height, src: block.src })
  pager.y += height + 8
}

/* ---------------------------------------------------------------------------------------------
 * Tables
 * ------------------------------------------------------------------------------------------- */

/** Column widths: share the width by how much text each column holds, but never narrower than its longest word. */
export const columnWidths = (
  table: TableBlock,
  available: number,
  baseSize: number,
  measure: Measure,
): number[] => {
  const columns = Math.max(
    1,
    ...table.rows.map((row) => row.cells.reduce((sum, cell) => sum + cell.colSpan, row.skipped.length)),
  )
  const want = new Array<number>(columns).fill(0)
  const longestWord = new Array<number>(columns).fill(0)
  for (const row of table.rows) {
    let column = 0
    const covered = new Set(row.skipped)
    for (const cell of row.cells) {
      while (covered.has(column)) column++
      if (cell.colSpan === 1) {
        for (const paragraph of cell.paragraphs) {
          const text = paragraph.runs.map((run: Run) => run.text).join('')
          want[column] = Math.max(want[column] ?? 0, measure(text, cell.header, false, baseSize))
          for (const word of text.split(/\s+/)) {
            longestWord[column] = Math.max(
              longestWord[column] ?? 0,
              measure(word, cell.header, false, baseSize),
            )
          }
        }
      }
      column += cell.colSpan
    }
  }
  const padding = 2 * CELL_PAD
  const preferred = want.map((value) => Math.max(value, 24) + padding)
  const minimum = longestWord.map((value) => Math.max(value, 16) + padding)
  const total = preferred.reduce((sum, value) => sum + value, 0)
  let widths = preferred.map((value) => (value / total) * available)
  widths = widths.map((value, i) => Math.max(value, Math.min(minimum[i] ?? 0, available / columns)))
  const sum = widths.reduce((a, b) => a + b, 0)
  return widths.map((value) => (value * available) / sum)
}

const placeTable = (pager: Pager, table: TableBlock, baseSize: number, measure: Measure): void => {
  const widths = columnWidths(table, pager.width, baseSize, measure)
  for (const row of table.rows) {
    const covered = new Set(row.skipped)
    // Each cell is flowed into lines; a row is cut where the page ends and carried on to the next page.
    interface CellRun {
      x: number
      width: number
      header: boolean
      lines: { line: Line; textStart: number }[]
    }
    const cells: CellRun[] = []
    let column = 0
    for (const cell of row.cells) {
      while (covered.has(column)) column++
      const x = widths.slice(0, column).reduce((a, b) => a + b, 0)
      const width = widths.slice(column, column + cell.colSpan).reduce((a, b) => a + b, 0)
      const lines: CellRun['lines'] = []
      for (const paragraph of cell.paragraphs) {
        const flow = flowParagraph(paragraph, width - 2 * CELL_PAD, baseSize, measure)
        for (const line of flow.lines) lines.push({ line, textStart: flow.textStart })
      }
      if (lines.length === 0)
        lines.push({ line: { pieces: [], height: baseSize * LINE_HEIGHT, baseline: baseSize }, textStart: 0 })
      cells.push({ x, width, header: cell.header, lines })
      column += cell.colSpan
    }

    let cursor = cells.map(() => 0)
    while (cursor.some((at, i) => at < (cells[i]?.lines.length ?? 0))) {
      const firstHeight = Math.max(...cells.map((cell, i) => cell.lines[cursor[i] ?? 0]?.line.height ?? 0))
      pager.ensure(firstHeight + 2 * CELL_PAD)
      const room = pager.bottom - pager.y - 2 * CELL_PAD
      let used = 0
      const taken = cells.map((cell, i) => {
        let height = 0
        let at = cursor[i] ?? 0
        const start = at
        while (at < cell.lines.length) {
          const next = cell.lines[at]?.line.height ?? 0
          if (height + next > room && at > start) break
          height += next
          at++
        }
        used = Math.max(used, height)
        return { start, end: at }
      })
      const segmentHeight = used + 2 * CELL_PAD
      for (const [i, cell] of cells.entries()) {
        const part = taken[i]
        if (!part) continue
        const left = pager.left + cell.x
        if (cell.header)
          pager.commands.push({
            kind: 'rect',
            x: left,
            y: pager.y,
            width: cell.width,
            height: segmentHeight,
            fill: 0.92,
          })
        let y = pager.y + CELL_PAD
        for (const { line, textStart } of cell.lines.slice(part.start, part.end)) {
          pager.commands.push(...textCommands(line, left + CELL_PAD + textStart, y))
          y += line.height
        }
        const grey = 0.55
        const top = pager.y
        const bottom = pager.y + segmentHeight
        pager.commands.push(
          { kind: 'line', x1: left, y1: top, x2: left + cell.width, y2: top, width: 0.5, grey },
          { kind: 'line', x1: left, y1: bottom, x2: left + cell.width, y2: bottom, width: 0.5, grey },
          { kind: 'line', x1: left, y1: top, x2: left, y2: bottom, width: 0.5, grey },
          {
            kind: 'line',
            x1: left + cell.width,
            y1: top,
            x2: left + cell.width,
            y2: bottom,
            width: 0.5,
            grey,
          },
        )
      }
      cursor = taken.map((part) => part.end)
      pager.y += segmentHeight
      if (cursor.some((at, i) => at < (cells[i]?.lines.length ?? 0))) pager.newPage()
    }
  }
  pager.y += baseSize * 0.8
}

/* ---------------------------------------------------------------------------------------------
 * The document
 * ------------------------------------------------------------------------------------------- */

/** Places every block on pages. An empty document still gets one blank page. */
export const layoutDocument = (
  blocks: readonly Block[],
  geometry: PageGeometry,
  options: DocxOptions,
  measure: Measure,
): LaidOut => {
  const pager = new Pager(geometry)
  for (const block of blocks) {
    if (block.kind === 'paragraph') placeParagraph(pager, block, options.fontSize, measure)
    else if (block.kind === 'table') placeTable(pager, block, options.fontSize, measure)
    else if (block.kind === 'image') placeImage(pager, block)
    else if (!pager.atTop) pager.newPage()
  }
  return { pages: pager.pages }
}
