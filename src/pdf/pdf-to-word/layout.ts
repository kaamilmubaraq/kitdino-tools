/**
 * Layout analysis for PDF to Word: turns the loose pieces of text pdf.js reports (each with a
 * position, size and font) into a document: headings, paragraphs, lists, simple tables and pictures.
 *
 * Pure maths on plain objects, so it runs in Node and is easy to test. Coordinates are PDF points
 * with the origin at the bottom-left of the page (y grows upward).
 *
 * This is a heuristic, not a layout engine: it reads one column at a time, top to bottom.
 * Multi-column pages, text boxes and forms come out approximated.
 */

export type FontFamily = 'sans' | 'serif' | 'mono'

/** One piece of text from pdf.js: a word, a phrase or a whole line, with its position. */
export interface TextPiece {
  text: string
  /** Left edge. */
  x: number
  /** Baseline. */
  y: number
  width: number
  /** Font size in points. */
  size: number
  bold?: boolean
  italic?: boolean
  family?: FontFamily
}

/** A picture found on a page. `png` is a finished PNG file. */
export interface ImagePiece {
  png: Uint8Array
  x: number
  /** Bottom edge. */
  y: number
  width: number
  height: number
  /** Size of the PNG in pixels. */
  pixelWidth: number
  pixelHeight: number
}

export interface PageInput {
  pageNumber: number
  width: number
  height: number
  pieces: TextPiece[]
  images: ImagePiece[]
}

/** A stretch of text with one look. */
export interface Run {
  text: string
  size: number
  bold: boolean
  italic: boolean
}

export type Align = 'left' | 'center'

export type Block =
  | { type: 'heading'; level: 1 | 2 | 3; runs: Run[]; size: number; align: Align }
  | { type: 'paragraph'; runs: Run[]; size: number; align: Align }
  | { type: 'list-item'; ordered: boolean; level: number; runs: Run[]; size: number }
  | { type: 'table'; rows: string[][] }
  | { type: 'image'; png: Uint8Array; width: number; height: number }

/** A block and where it came from, so the Word file can restart pages. */
export interface PlacedBlock {
  block: Block
  /** One-based PDF page number. */
  page: number
}

export interface DocumentModel {
  blocks: PlacedBlock[]
  /** Page size of the first page in points, used for the Word page. */
  pageWidth: number
  pageHeight: number
  /** Side margin in points, taken from where the text starts. */
  margin: number
  /** The most common text size, which becomes the Word default. */
  bodySize: number
  /** The look of the main text. */
  family: FontFamily
  /** Size of each heading level in the PDF. */
  headingSizes: Record<1 | 2 | 3, number>
  stats: LayoutStats
}

export interface LayoutStats {
  headings: number
  paragraphs: number
  listItems: number
  tables: number
  images: number
  /** Repeated page headers, footers and page numbers that were left out. */
  headersRemoved: number
}

interface Segment {
  x0: number
  x1: number
  text: string
  runs: Run[]
}

interface Line {
  page: number
  y: number
  size: number
  x0: number
  x1: number
  segments: Segment[]
  text: string
  runs: Run[]
  bold: boolean
}

// ---------------------------------------------------------------------------------------------
// Pieces to lines
// ---------------------------------------------------------------------------------------------

const MARKER_ONLY = /^(?:[•◦▪▫●○■□‣⁃·*\-–—]|\d{1,3}[.)]|[a-z]\))$/

const sameLook = (a: Run, b: Run) =>
  a.bold === b.bold && a.italic === b.italic && Math.abs(a.size - b.size) < 0.6

function pushRun(runs: Run[], run: Run) {
  const last = runs[runs.length - 1]
  if (last && sameLook(last, run)) last.text += run.text
  else runs.push({ ...run })
}

function lineFromPieces(pieces: TextPiece[], page: number): Line | undefined {
  const sorted = [...pieces].sort((a, b) => a.x - b.x)
  const segments: Segment[] = []
  let current: Segment | undefined
  let previousEnd = Number.NEGATIVE_INFINITY
  let previousSize = sorted[0]?.size ?? 10
  for (const piece of sorted) {
    const size = Math.max(piece.size, 1)
    const gap = piece.x - previousEnd
    const run: Run = {
      text: piece.text,
      size: piece.size,
      bold: piece.bold ?? false,
      italic: piece.italic ?? false,
    }
    const wide = gap > 1.4 * Math.max(size, previousSize)
    if (!current || wide) {
      current = { x0: piece.x, x1: piece.x + piece.width, text: '', runs: [] }
      segments.push(current)
    } else if (gap > 0.12 * size && !/\s$/.test(current.text) && !/^\s/.test(piece.text)) {
      pushRun(current.runs, { ...run, text: ' ' })
      current.text += ' '
    }
    pushRun(current.runs, run)
    current.text += piece.text
    current.x1 = Math.max(current.x1, piece.x + piece.width)
    previousEnd = piece.x + piece.width
    previousSize = size
  }

  // Tidy each segment: single spaces, no spaces at the edges.
  for (const segment of segments) {
    for (const run of segment.runs) run.text = run.text.replace(/[ \t ]+/g, ' ')
    const first = segment.runs[0]
    if (first) first.text = first.text.replace(/^\s+/, '')
    const last = segment.runs[segment.runs.length - 1]
    if (last) last.text = last.text.replace(/\s+$/, '')
    segment.runs = segment.runs.filter((run) => run.text !== '')
    segment.text = segment.runs.map((run) => run.text).join('')
  }
  const kept = segments.filter((segment) => segment.text !== '')

  // A bullet or number standing alone belongs to the text after it, not a table column.
  while (kept.length >= 2 && MARKER_ONLY.test(kept[0]!.text)) {
    const [marker, next] = kept as [Segment, Segment]
    const first = next.runs[0]
    next.runs.unshift({
      text: `${marker.text} `,
      size: first?.size ?? marker.runs[0]?.size ?? 10,
      bold: false,
      italic: false,
    })
    next.text = `${marker.text} ${next.text}`
    next.x0 = marker.x0
    kept.shift()
  }
  if (kept.length === 0) return undefined

  const characters = new Map<number, number>()
  let boldChars = 0
  let totalChars = 0
  for (const segment of kept) {
    for (const run of segment.runs) {
      const key = Math.round(run.size * 2) / 2
      characters.set(key, (characters.get(key) ?? 0) + run.text.length)
      totalChars += run.text.length
      if (run.bold) boldChars += run.text.length
    }
  }
  const size = [...characters.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 10
  const runs: Run[] = []
  for (const [index, segment] of kept.entries()) {
    if (index > 0) pushRun(runs, { ...(segment.runs[0] ?? runs[runs.length - 1]!), text: ' ' })
    for (const run of segment.runs) pushRun(runs, run)
  }
  return {
    page,
    y: Math.max(...sorted.map((piece) => piece.y)),
    size,
    x0: kept[0]!.x0,
    x1: kept[kept.length - 1]!.x1,
    segments: kept,
    text: kept.map((segment) => segment.text).join(' '),
    runs,
    bold: totalChars > 0 && boldChars / totalChars > 0.85,
  }
}

/** Groups pieces that share a baseline into lines, top to bottom. */
export function buildLines(page: PageInput): Line[] {
  const pieces = page.pieces
    .filter((piece) => piece.text.trim() !== '')
    .sort((a, b) => b.y - a.y || a.x - b.x)
  const groups: TextPiece[][] = []
  let reference = Number.NaN
  let referenceSize = 0
  for (const piece of pieces) {
    const tolerance = Math.max(1.5, 0.3 * Math.max(piece.size, referenceSize))
    if (groups.length > 0 && Math.abs(piece.y - reference) <= tolerance) {
      groups[groups.length - 1]!.push(piece)
      if (piece.size > referenceSize) {
        referenceSize = piece.size
        reference = piece.y
      }
    } else {
      groups.push([piece])
      reference = piece.y
      referenceSize = piece.size
    }
  }
  const lines: Line[] = []
  for (const group of groups) {
    const line = lineFromPieces(group, page.pageNumber)
    if (line) lines.push(line)
  }
  return lines
}

// ---------------------------------------------------------------------------------------------
// Headers and footers
// ---------------------------------------------------------------------------------------------

const normaliseKey = (text: string) => text.toLowerCase().replace(/\d+/g, '#').replace(/\s+/g, ' ').trim()

/** Drops lines that repeat in the top or bottom band of most pages: running titles and page numbers. */
function removeRunningLines(pages: { input: PageInput; lines: Line[] }[]): number {
  if (pages.length < 3) return 0
  const counts = new Map<string, Set<number>>()
  const inBand = (input: PageInput, line: Line) =>
    line.y > input.height * 0.92 || line.y < input.height * 0.08
  for (const { input, lines } of pages) {
    for (const line of lines) {
      if (!inBand(input, line)) continue
      const key = normaliseKey(line.text)
      if (!counts.has(key)) counts.set(key, new Set())
      counts.get(key)!.add(input.pageNumber)
    }
  }
  const needed = Math.max(3, Math.ceil(pages.length * 0.6))
  let removed = 0
  for (const page of pages) {
    page.lines = page.lines.filter((line) => {
      if (!inBand(page.input, line)) return true
      const repeats = (counts.get(normaliseKey(line.text))?.size ?? 0) >= needed
      if (repeats) removed++
      return !repeats
    })
  }
  return removed
}

// ---------------------------------------------------------------------------------------------
// Lines to blocks
// ---------------------------------------------------------------------------------------------

const BULLET = /^([•◦▪▫●○■□‣⁃·*\-–—])\s+(?=\S)/
const NUMBER = /^(?:\d{1,3}[.)]|\(?[a-z]\))\s+(?=\S)/

/** Cuts the marker off the first run(s) of a line. */
function withoutMarker(runs: Run[], length: number): Run[] {
  const copy = runs.map((run) => ({ ...run }))
  let remaining = length
  for (const run of copy) {
    const cut = Math.min(remaining, run.text.length)
    run.text = run.text.slice(cut)
    remaining -= cut
    if (remaining === 0) break
  }
  const kept = copy.filter((run) => run.text !== '')
  if (kept[0]) kept[0].text = kept[0].text.replace(/^\s+/, '')
  return kept
}

function listMarker(line: Line): { ordered: boolean; length: number } | undefined {
  const bullet = BULLET.exec(line.text)
  if (bullet) return { ordered: false, length: bullet[0].length }
  const number = NUMBER.exec(line.text)
  if (number) return { ordered: true, length: number[0].length }
  return undefined
}

/** Runs of a table-looking line must be short: two columns of prose are not a table. */
const looksLikeCells = (line: Line) =>
  line.segments.length >= 2 &&
  line.segments.every((segment) => segment.text.length <= 60) &&
  line.segments.reduce((sum, segment) => sum + segment.text.length, 0) / line.segments.length <= 28

const near = (a: number, b: number, tolerance: number) => Math.abs(a - b) <= tolerance

function alignedWith(row: Line, above: Line): boolean {
  if (row.segments.length !== above.segments.length) return false
  const tolerance = Math.max(6, 0.6 * Math.max(row.size, above.size))
  return row.segments.every((segment, index) => {
    const other = above.segments[index]!
    return (
      near(segment.x0, other.x0, tolerance) ||
      near(segment.x1, other.x1, tolerance) ||
      near((segment.x0 + segment.x1) / 2, (other.x0 + other.x1) / 2, tolerance)
    )
  })
}

/** The most common text size by characters, so headings and fine print are measured against it. */
function dominantSize(lines: Line[]): number {
  const characters = new Map<number, number>()
  for (const line of lines) characters.set(line.size, (characters.get(line.size) ?? 0) + line.text.length)
  return [...characters.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 11
}

const trimRuns = (runs: Run[]): Run[] => {
  const copy = runs.map((run) => ({ ...run }))
  const first = copy[0]
  if (first) first.text = first.text.replace(/^\s+/, '')
  const last = copy[copy.length - 1]
  if (last) last.text = last.text.replace(/\s+$/, '')
  return copy.filter((run) => run.text !== '')
}

/** Adds the runs of the next line to a paragraph, joining words split by a hyphen at the line end. */
function appendRuns(target: Run[], next: Run[]) {
  const last = target[target.length - 1]
  const first = next[0]
  if (!last || !first) {
    for (const run of next) pushRun(target, run)
    return
  }
  if (/[a-zÀ-ɏ]-$/.test(last.text) && /^[a-zÀ-ɏ]/.test(first.text)) {
    last.text = last.text.slice(0, -1)
  } else if (!/\s$/.test(last.text)) {
    pushRun(target, { ...last, text: ' ' })
  }
  for (const run of next) pushRun(target, run)
}

const headingLevel = (ratio: number): 1 | 2 | 3 => (ratio >= 1.5 ? 1 : ratio >= 1.25 ? 2 : 3)

interface PendingBlock {
  block: Block
  top: number
  page: number
}

function blocksForPage(
  lines: Line[],
  input: PageInput,
  body: number,
  boldBody: boolean,
  stats: LayoutStats,
): PendingBlock[] {
  const out: PendingBlock[] = []
  const blockWidthRight = Math.max(...lines.map((line) => line.x1), 0)
  const blockLeft = Math.min(...lines.map((line) => line.x0), input.width)
  const textWidth = Math.max(blockWidthRight - blockLeft, 1)
  const centerOfPage = input.width / 2

  const isCentered = (line: Line) =>
    Math.abs((line.x0 + line.x1) / 2 - centerOfPage) < input.width * 0.03 &&
    line.x0 - blockLeft > textWidth * 0.08

  const isHeadingLine = (line: Line) => {
    const ratio = line.size / body
    if (line.text.length > 160) return false
    if (ratio >= 1.12) return true
    return (
      !boldBody &&
      line.bold &&
      ratio >= 0.95 &&
      line.text.length <= 80 &&
      !/[.,;]$/.test(line.text) &&
      line.segments.length === 1
    )
  }

  let paragraph:
    | { runs: Run[]; size: number; top: number; lastLine: Line; lines: number; centered: boolean }
    | undefined
  let item:
    | { ordered: boolean; level: number; runs: Run[]; size: number; top: number; lastLine: Line }
    | undefined
  const listLeft = { value: Number.POSITIVE_INFINITY }

  const flushParagraph = () => {
    if (!paragraph) return
    const runs = trimRuns(paragraph.runs)
    if (runs.length) {
      stats.paragraphs++
      out.push({
        block: {
          type: 'paragraph',
          runs,
          size: paragraph.size,
          align: paragraph.centered && paragraph.lines <= 2 ? 'center' : 'left',
        },
        top: paragraph.top,
        page: input.pageNumber,
      })
    }
    paragraph = undefined
  }
  const flushItem = () => {
    if (!item) return
    const runs = trimRuns(item.runs)
    if (runs.length) {
      stats.listItems++
      out.push({
        block: { type: 'list-item', ordered: item.ordered, level: item.level, runs, size: item.size },
        top: item.top,
        page: input.pageNumber,
      })
    }
    item = undefined
  }
  const flush = () => {
    flushParagraph()
    flushItem()
  }

  let index = 0
  while (index < lines.length) {
    const line = lines[index]!
    const marker = listMarker(line)

    // Table: two or more neighbouring lines that split into the same columns.
    if (!marker && looksLikeCells(line)) {
      let end = index
      while (end + 1 < lines.length) {
        const next = lines[end + 1]!
        const current = lines[end]!
        if (
          listMarker(next) ||
          !looksLikeCells(next) ||
          current.y - next.y > 2.6 * Math.max(current.size, next.size) ||
          !alignedWith(next, current)
        )
          break
        end++
      }
      if (end > index) {
        flush()
        const rows = lines.slice(index, end + 1).map((row) => row.segments.map((segment) => segment.text))
        stats.tables++
        out.push({ block: { type: 'table', rows }, top: line.y, page: input.pageNumber })
        index = end + 1
        continue
      }
    }

    if (!marker && isHeadingLine(line)) {
      flush()
      // A title that wraps onto a second line stays one heading.
      let text = trimRuns(line.runs)
      let last = line
      while (index + 1 < lines.length) {
        const next = lines[index + 1]!
        if (
          !isHeadingLine(next) ||
          listMarker(next) ||
          Math.abs(next.size - line.size) > 0.6 ||
          last.y - next.y > 1.6 * line.size
        )
          break
        const merged = [...text]
        appendRuns(merged, trimRuns(next.runs))
        text = merged
        last = next
        index++
      }
      stats.headings++
      out.push({
        block: {
          type: 'heading',
          level: headingLevel(line.size / body),
          runs: text,
          size: line.size,
          align: isCentered(line) ? 'center' : 'left',
        },
        top: line.y,
        page: input.pageNumber,
      })
      index++
      continue
    }

    if (marker) {
      flush()
      listLeft.value = Math.min(listLeft.value, line.x0)
      const level = Math.min(2, Math.floor((line.x0 - listLeft.value + 0.5 * line.size) / (2 * line.size)))
      item = {
        ordered: marker.ordered,
        level: Math.max(0, level),
        runs: withoutMarker(line.runs, marker.length),
        size: line.size,
        top: line.y,
        lastLine: line,
      }
      index++
      continue
    }

    // Plain text. A wrapped list item continues; otherwise it joins or starts a paragraph.
    if (
      item &&
      line.x0 >= item.lastLine.x0 + 0.4 * line.size &&
      item.lastLine.y - line.y <= 1.7 * line.size
    ) {
      appendRuns(item.runs, trimRuns(line.runs))
      item.lastLine = line
      index++
      continue
    }
    flushItem()
    listLeft.value = Number.POSITIVE_INFINITY

    if (paragraph) {
      const previous = paragraph.lastLine
      const gap = previous.y - line.y
      const indented = line.x0 - previous.x0 > 1.2 * line.size && previous.x0 - blockLeft < line.size
      const shortEnd =
        previous.x1 < blockLeft + textWidth * 0.8 && /[.!?:"”)]$/.test(previous.text) && paragraph.lines >= 1
      const newParagraph =
        gap > 1.65 * Math.max(line.size, previous.size) ||
        Math.abs(line.size - previous.size) > 0.12 * body ||
        indented ||
        shortEnd ||
        isCentered(previous) !== isCentered(line)
      if (newParagraph) flushParagraph()
    }
    if (!paragraph) {
      paragraph = {
        runs: [],
        size: line.size,
        top: line.y,
        lastLine: line,
        lines: 0,
        centered: isCentered(line),
      }
    }
    appendRuns(paragraph.runs, trimRuns(line.runs))
    paragraph.lastLine = line
    paragraph.lines++
    index++
  }
  flush()
  return out
}

// ---------------------------------------------------------------------------------------------
// The whole document
// ---------------------------------------------------------------------------------------------

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

function dominantFamily(pages: PageInput[]): FontFamily {
  const counts: Record<FontFamily, number> = { sans: 0, serif: 0, mono: 0 }
  for (const page of pages) {
    for (const piece of page.pieces) counts[piece.family ?? 'sans'] += piece.text.length
  }
  return (Object.entries(counts) as [FontFamily, number][]).sort((a, b) => b[1] - a[1])[0]![0]
}

/** Builds the document from the pieces of every page. */
export function analyzePages(pages: readonly PageInput[]): DocumentModel {
  const stats: LayoutStats = {
    headings: 0,
    paragraphs: 0,
    listItems: 0,
    tables: 0,
    images: 0,
    headersRemoved: 0,
  }
  const analysed = pages.map((input) => ({ input, lines: buildLines(input) }))
  stats.headersRemoved = removeRunningLines(analysed)

  const allLines = analysed.flatMap((page) => page.lines)
  const body = dominantSize(allLines)
  const boldChars = allLines.reduce((sum, line) => sum + (line.bold ? line.text.length : 0), 0)
  const totalChars = allLines.reduce((sum, line) => sum + line.text.length, 0)
  const boldBody = totalChars > 0 && boldChars / totalChars > 0.6

  const blocks: PlacedBlock[] = []
  const headingSeen: Record<1 | 2 | 3, number[]> = { 1: [], 2: [], 3: [] }
  for (const { input, lines } of analysed) {
    const text = blocksForPage(lines, input, body, boldBody, stats)
    const images = [...input.images].sort((a, b) => b.y + b.height - (a.y + a.height))
    const queue = [...text]
    const merged: PendingBlock[] = []
    for (const image of images) {
      const top = image.y + image.height
      while (queue.length && queue[0]!.top >= top) merged.push(queue.shift()!)
      // Pictures are scaled to fit a normal page width and never enlarged.
      const maxWidth = Math.max(input.width - 2 * 36, 100)
      const scale = Math.min(1, maxWidth / image.width)
      stats.images++
      merged.push({
        block: { type: 'image', png: image.png, width: image.width * scale, height: image.height * scale },
        top,
        page: input.pageNumber,
      })
    }
    merged.push(...queue)
    for (const entry of merged) {
      blocks.push({ block: entry.block, page: entry.page })
      if (entry.block.type === 'heading') headingSeen[entry.block.level].push(entry.block.size)
    }
  }

  const first = pages[0]
  const leftEdges = allLines.map((line) => line.x0).sort((a, b) => a - b)
  const margin = clamp(leftEdges[Math.floor(leftEdges.length / 2)] ?? 54, 36, 72)
  const sizeOf = (level: 1 | 2 | 3) => {
    const seen = headingSeen[level]
    if (seen.length === 0) return level === 1 ? body * 1.8 : level === 2 ? body * 1.4 : body * 1.15
    return seen.reduce((a, b) => a + b, 0) / seen.length
  }
  return {
    blocks,
    pageWidth: first?.width ?? 595,
    pageHeight: first?.height ?? 842,
    margin,
    bodySize: body,
    family: dominantFamily([...pages]),
    headingSizes: { 1: sizeOf(1), 2: sizeOf(2), 3: sizeOf(3) },
    stats,
  }
}
