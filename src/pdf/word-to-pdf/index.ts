/**
 * word-to-pdf: the pure parts. Options, the check that a file is a .docx, the Word-to-HTML settings, turning that
 * HTML into a list of blocks (paragraphs, lists, tables, pictures) and the print stylesheet for the browser's own
 * "Save as PDF" route. Page layout is in `./layout`; the browser parts are in `web.ts`.
 *
 * How a document travels: mammoth reads the .docx and writes clean HTML (headings, lists, tables, links, pictures
 * as data addresses). `htmlToBlocks` reads that HTML with htmlparser2. `layout` places the blocks on pages and
 * `web.ts` draws them with pdf-lib. Mammoth keeps meaning, not looks: it drops fonts, colours, sizes, alignment and
 * margins, so both routes (our own PDF and the browser's print route) start from the same structure.
 */

import { ToolError } from '@kitdino/tools/shared/errors'
import { parseDocument } from 'htmlparser2'

/* ---------------------------------------------------------------------------------------------
 * Options
 * ------------------------------------------------------------------------------------------- */

export type PageSize = 'a4' | 'letter'
export type FontFamily = 'sans' | 'serif'
export type Margins = 'normal' | 'narrow'

export interface DocxOptions {
  pageSize: PageSize
  /** Sans is Helvetica, serif is Times: the PDF standard fonts, which every PDF viewer has. */
  font: FontFamily
  /** Body text size in points. Headings scale from it. */
  fontSize: number
  margins: Margins
}

export const DEFAULT_OPTIONS: DocxOptions = { pageSize: 'a4', font: 'sans', fontSize: 11, margins: 'normal' }
export const MIN_FONT_SIZE = 8
export const MAX_FONT_SIZE = 18

const PAGE_POINTS: Record<PageSize, { width: number; height: number }> = {
  a4: { width: 595.28, height: 841.89 },
  letter: { width: 612, height: 792 },
}
const MARGIN_POINTS: Record<Margins, number> = { normal: 72, narrow: 36 }

/** Fills in defaults and checks every value. Throws a plain-words error for a value that makes no sense. */
export const resolveOptions = (given: Partial<DocxOptions> = {}): DocxOptions => {
  const options = { ...DEFAULT_OPTIONS, ...given }
  if (!(options.pageSize in PAGE_POINTS)) {
    throw new ToolError('Page size must be A4 or Letter.', 'docx-page-size')
  }
  if (options.font !== 'sans' && options.font !== 'serif') {
    throw new ToolError('Font must be sans or serif.', 'docx-font')
  }
  if (!(options.margins in MARGIN_POINTS)) {
    throw new ToolError('Margins must be normal or narrow.', 'docx-margins')
  }
  if (!Number.isFinite(options.fontSize)) {
    throw new ToolError('Text size must be a number.', 'docx-font-size')
  }
  return { ...options, fontSize: Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, options.fontSize)) }
}

export interface PageGeometry {
  pageWidth: number
  pageHeight: number
  margin: number
}

export const pageGeometry = (options: DocxOptions): PageGeometry => ({
  pageWidth: PAGE_POINTS[options.pageSize].width,
  pageHeight: PAGE_POINTS[options.pageSize].height,
  margin: MARGIN_POINTS[options.margins],
})

/* ---------------------------------------------------------------------------------------------
 * The file
 * ------------------------------------------------------------------------------------------- */

/** Largest .docx we accept: it is unzipped in memory. */
export const MAX_DOCX_BYTES = 60 * 1024 * 1024

/**
 * Checks the first bytes: a .docx is a ZIP ("PK"). The old .doc format starts with the OLE signature and gets its
 * own message, because the fix is different (open it in Word and save as .docx).
 */
export const checkDocx = (bytes: Uint8Array): void => {
  if (bytes.length === 0) throw new ToolError('This file is empty.', 'docx-empty')
  if (bytes.length > MAX_DOCX_BYTES) {
    throw new ToolError(
      'This document is larger than 60 MB. Remove big pictures and try again.',
      'docx-too-big',
    )
  }
  if (bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0) {
    throw new ToolError(
      'This is an old Word file (.doc). Open it in Word or Google Docs, save it as .docx, and try again.',
      'docx-legacy',
    )
  }
  if (bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
    throw new ToolError('This does not look like a Word .docx file.', 'docx-not-docx')
  }
}

/** Where the converted file is named after: the document's name with `.pdf`. */
export const pdfName = (source: string): string =>
  `${source.replace(/\.[^./\\]+$/, '').trim() || 'document'}.pdf`

/** Mammoth's style map: Word's Title and Subtitle become headings, a page break stays a page break. */
export const STYLE_MAP: readonly string[] = [
  "p[style-name='Title'] => h1.title:fresh",
  "p[style-name='Subtitle'] => h2.subtitle:fresh",
  "br[type='page'] => hr.page-break",
]

/* ---------------------------------------------------------------------------------------------
 * Blocks
 * ------------------------------------------------------------------------------------------- */

export interface Run {
  text: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  strike?: boolean
  script?: 'sup' | 'sub'
  /** Web address the text links to. */
  link?: string
}

export interface ParagraphBlock {
  kind: 'paragraph'
  runs: Run[]
  /** 0 is body text, 1 to 6 are headings. */
  level: number
  /** List nesting: 0 outside lists, 1 for a list, 2 for a list inside a list. */
  depth: number
  /** The bullet or number of a list item. */
  marker?: string
}

export interface TableCell {
  header: boolean
  paragraphs: ParagraphBlock[]
  colSpan: number
}

export interface TableBlock {
  kind: 'table'
  rows: {
    cells: TableCell[] /** Columns the row skips because a cell above spans down into them. */
    skipped: number[]
  }[]
}

export interface ImageBlock {
  kind: 'image'
  /** The picture as a `data:` address, as mammoth writes it. */
  src: string
  alt: string
  /** Pixel size of the picture. Zero until the browser part has looked at it. */
  width: number
  height: number
}

export type Block = ParagraphBlock | TableBlock | ImageBlock | { kind: 'pagebreak' }

export interface ParsedDocument {
  blocks: Block[]
  /** Characters the standard PDF fonts cannot draw (they appear as "?"), each once. */
  missing: string[]
}

/** The 27 characters Windows-1252 has beyond Latin-1, between 0x80 and 0x9F. The standard PDF fonts can draw these. */
const WIN_ANSI_EXTRA = new Set([
  0x20ac, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, 0x02c6, 0x2030, 0x0160, 0x2039, 0x0152, 0x017d,
  0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, 0x02dc, 0x2122, 0x0161, 0x203a, 0x0153, 0x017e,
  0x0178,
])

/** True when a standard PDF font (Helvetica, Times) has this character. */
export const isWinAnsi = (codePoint: number): boolean =>
  (codePoint >= 0x20 && codePoint <= 0x7e) ||
  (codePoint >= 0xa0 && codePoint <= 0xff) ||
  WIN_ANSI_EXTRA.has(codePoint)

/** Characters that look the same as a plain one but are not in the standard fonts. */
const LOOK_ALIKES: Record<string, string> = {
  '‐': '-',
  '‑': '-',
  '‒': '-',
  '−': '-',
  ' ': ' ',
  ' ': ' ',
  ' ': ' ',
  ' ': ' ',
  ' ': ' ',
  '→': '->',
  '←': '<-',
  '≤': '<=',
  '≥': '>=',
  '′': "'",
  '″': '"',
  '\t': ' ',
}

/** Characters with no width that Word leaves in text: removed. */
const INVISIBLE = /[­​-‍⁠﻿]/g

/**
 * Makes text drawable with the standard PDF fonts: look-alikes become plain characters, invisible ones go, and
 * anything else the fonts do not have becomes "?" and is reported in `missing`.
 */
export const toDrawable = (text: string, missing?: Set<string>): string => {
  let out = ''
  for (const char of text.replace(INVISIBLE, '')) {
    const swap = LOOK_ALIKES[char]
    const code = char.codePointAt(0) ?? 0
    if (swap !== undefined) out += swap
    else if (char === '\n' || isWinAnsi(code)) out += char
    else {
      out += '?'
      missing?.add(char)
    }
  }
  return out
}

/* ---------------------------------------------------------------------------------------------
 * HTML to blocks
 * ------------------------------------------------------------------------------------------- */

interface HtmlNode {
  type: string
  name?: string
  data?: string
  attribs?: Record<string, string>
  children?: HtmlNode[]
}

type Style = Omit<Run, 'text'>

const INLINE_STYLES: Record<string, Style> = {
  strong: { bold: true },
  b: { bold: true },
  em: { italic: true },
  i: { italic: true },
  u: { underline: true },
  s: { strike: true },
  strike: { strike: true },
  del: { strike: true },
  sup: { script: 'sup' },
  sub: { script: 'sub' },
}

const HEADING = /^h([1-6])$/

const cleanLink = (href: string | undefined): string | undefined =>
  href && /^(https?:|mailto:)/i.test(href) ? href : undefined

const isElement = (node: HtmlNode): boolean =>
  node.type === 'tag' || node.type === 'script' || node.type === 'style'

/** Reads the HTML mammoth writes and returns blocks ready to lay out. */
export const htmlToBlocks = (html: string): ParsedDocument => {
  const missing = new Set<string>()
  const root = parseDocument(html) as unknown as HtmlNode
  const blocks: Block[] = []

  // Inline content collects into runs; a block-level element or a picture ends the current paragraph.
  const readRuns = (nodes: HtmlNode[], style: Style, runs: Run[], pictures: ImageBlock[]): void => {
    for (const node of nodes) {
      if (node.type === 'text') {
        const text = toDrawable((node.data ?? '').replace(/\s+/g, ' '), missing)
        if (text) runs.push({ ...style, text })
      } else if (isElement(node) && node.name === 'br') {
        runs.push({ ...style, text: '\n' })
      } else if (isElement(node) && node.name === 'img') {
        pictures.push({
          kind: 'image',
          src: node.attribs?.src ?? '',
          alt: node.attribs?.alt ?? '',
          width: 0,
          height: 0,
        })
      } else if (isElement(node) && node.name) {
        const link = node.name === 'a' ? cleanLink(node.attribs?.href) : undefined
        const next: Style = { ...style, ...(INLINE_STYLES[node.name] ?? {}), ...(link && { link }) }
        readRuns(node.children ?? [], next, runs, pictures)
      }
    }
  }

  const paragraph = (nodes: HtmlNode[], level: number, depth: number, marker?: string): Block[] => {
    const runs: Run[] = []
    const pictures: ImageBlock[] = []
    readRuns(nodes, {}, runs, pictures)
    const trimmed = trimRuns(runs)
    const out: Block[] = []
    if (trimmed.length || marker) {
      out.push({ kind: 'paragraph', runs: trimmed, level, depth, ...(marker && { marker }) })
    }
    out.push(...pictures)
    return out
  }

  const readList = (list: HtmlNode, depth: number, target: Block[]): void => {
    const ordered = list.name === 'ol'
    let number = 0
    for (const item of list.children ?? []) {
      if (!isElement(item) || item.name !== 'li') continue
      number++
      const content = (item.children ?? []).filter(
        (child) => !(isElement(child) && (child.name === 'ul' || child.name === 'ol')),
      )
      target.push(...paragraph(content, 0, depth, ordered ? `${number}.` : '•'))
      for (const nested of item.children ?? []) {
        if (isElement(nested) && (nested.name === 'ul' || nested.name === 'ol'))
          readList(nested, depth + 1, target)
      }
    }
  }

  const readTable = (table: HtmlNode): TableBlock => {
    const rows: TableBlock['rows'] = []
    const carried: number[] = [] // rows still to cover per column, from cells that span down
    const collect = (node: HtmlNode): HtmlNode[] =>
      (node.children ?? []).flatMap((child) =>
        isElement(child) && child.name === 'tr' ? [child] : isElement(child) ? collect(child) : [],
      )
    for (const tr of collect(table)) {
      const cells: TableCell[] = []
      const skipped: number[] = []
      let column = 0
      const skipCovered = () => {
        while ((carried[column] ?? 0) > 0) {
          carried[column] = (carried[column] ?? 0) - 1
          skipped.push(column)
          column++
        }
      }
      for (const cell of tr.children ?? []) {
        if (!isElement(cell) || (cell.name !== 'td' && cell.name !== 'th')) continue
        skipCovered()
        const colSpan = Math.max(1, Number.parseInt(cell.attribs?.colspan ?? '1', 10) || 1)
        const rowSpan = Math.max(1, Number.parseInt(cell.attribs?.rowspan ?? '1', 10) || 1)
        const inner: Block[] = []
        readBlocks(cell.children ?? [], 0, inner, true)
        const paragraphs = inner.flatMap((block): ParagraphBlock[] =>
          block.kind === 'paragraph' ? [block] : [],
        )
        cells.push({ header: cell.name === 'th', paragraphs, colSpan })
        if (rowSpan > 1) for (let c = 0; c < colSpan; c++) carried[column + c] = rowSpan - 1
        column += colSpan
      }
      skipCovered()
      if (cells.length) rows.push({ cells, skipped })
    }
    return { kind: 'table', rows }
  }

  // Runs of loose inline content between block elements form their own paragraph.
  const readBlocks = (nodes: HtmlNode[], depth: number, target: Block[], flat = false): void => {
    let loose: HtmlNode[] = []
    const flush = () => {
      if (loose.length) target.push(...paragraph(loose, 0, depth))
      loose = []
    }
    for (const node of nodes) {
      const name = isElement(node) ? node.name : undefined
      const heading = name ? HEADING.exec(name) : null
      if (heading) {
        flush()
        target.push(...paragraph(node.children ?? [], Number(heading[1]), depth))
      } else if (name === 'p' || name === 'pre' || name === 'blockquote' || name === 'div') {
        flush()
        if (name === 'div' && !flat) readBlocks(node.children ?? [], depth, target)
        else target.push(...paragraph(node.children ?? [], 0, depth))
      } else if (name === 'ul' || name === 'ol') {
        flush()
        if (flat) {
          // A list inside a table cell is drawn as indented paragraphs.
          readList(node, 1, target)
        } else readList(node, depth + 1, target)
      } else if (name === 'table') {
        flush()
        if (!flat) target.push(readTable(node))
        else target.push(...paragraph(node.children ?? [], 0, depth))
      } else if (name === 'hr') {
        flush()
        target.push({ kind: 'pagebreak' })
      } else if (
        node.type === 'text' ||
        name === 'img' ||
        (name && (name in INLINE_STYLES || name === 'a' || name === 'br' || name === 'span'))
      ) {
        loose.push(node)
      } else if (isElement(node)) {
        flush()
        readBlocks(node.children ?? [], depth, target, flat)
      }
    }
    flush()
  }

  readBlocks(root.children ?? [], 0, blocks)
  return { blocks, missing: [...missing] }
}

/** Removes spaces at the start and end of a paragraph and joins neighbouring runs that look the same. */
const trimRuns = (runs: Run[]): Run[] => {
  const kept = runs.map((run) => ({ ...run }))
  while (kept[0] && /^\s+$/.test(kept[0].text) && kept[0].text !== '\n') kept.shift()
  const first = kept[0]
  if (first) first.text = first.text.replace(/^ +/, '')
  while (kept.length && /^\s+$/.test(kept[kept.length - 1]?.text ?? '')) kept.pop()
  const last = kept[kept.length - 1]
  if (last) last.text = last.text.replace(/ +$/, '')
  const merged: Run[] = []
  for (const run of kept) {
    const before = merged[merged.length - 1]
    if (before && sameStyle(before, run) && before.text !== '\n' && run.text !== '\n') before.text += run.text
    else merged.push(run)
  }
  return merged.filter((run) => run.text !== '')
}

const sameStyle = (a: Run, b: Run): boolean =>
  !!a.bold === !!b.bold &&
  !!a.italic === !!b.italic &&
  !!a.underline === !!b.underline &&
  !!a.strike === !!b.strike &&
  a.script === b.script &&
  a.link === b.link

/** Plain text of a paragraph, for measuring and tests. */
export const runsText = (runs: readonly Run[]): string => runs.map((run) => run.text).join('')

/* ---------------------------------------------------------------------------------------------
 * The browser's own Save as PDF
 * ------------------------------------------------------------------------------------------- */

const escapeHtml = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * A complete page for the browser's print route: mammoth's HTML with a stylesheet for paper. The browser draws it
 * with its own fonts, so every script works (Arabic, Japanese, emoji). The person finishes in the print dialog.
 */
export const printDocument = (bodyHtml: string, title: string, options: DocxOptions): string => {
  const geometry = pageGeometry(options)
  const family = options.font === 'serif' ? '"Times New Roman", Times, serif' : 'Arial, Helvetica, sans-serif'
  const margin = geometry.margin
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>
@page{size:${options.pageSize === 'a4' ? 'A4' : 'letter'};margin:${margin}pt}
html{font:${options.fontSize}pt/1.35 ${family};color:#000;background:#fff}
body{margin:0}
h1,h2,h3,h4,h5,h6{line-height:1.2;margin:1em 0 .4em;break-after:avoid}
h1{font-size:2em}h2{font-size:1.5em}h3{font-size:1.25em}h4,h5,h6{font-size:1.05em}
p{margin:0 0 .6em}
ul,ol{margin:0 0 .6em;padding-inline-start:1.6em}
table{border-collapse:collapse;width:100%;margin:0 0 .8em}
td,th{border:.5pt solid #888;padding:3pt 5pt;vertical-align:top;text-align:start}
th{background:#eee}
tr{break-inside:avoid}
img{max-width:100%;height:auto;break-inside:avoid}
a{color:#0645ad}
hr.page-break{border:0;break-after:page;margin:0}
</style></head><body dir="auto">${bodyHtml}</body></html>`
}
