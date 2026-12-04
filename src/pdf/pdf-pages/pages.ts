import type { PDFDocument } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'
import { type RunOptions, throwIfAborted } from '../../shared/options'
import { createPdf, loadPdf, loadPdfLib, type PdfInput, pdfInput, savePdf } from '../shared/load'
import { allPages, parsePageGroups, parsePageRanges } from '../shared/ranges'

export interface PagesOptions extends RunOptions {
  /** Password that opens the file, if it has one. The saved result is not encrypted. */
  password?: string
}

/** One page of the result: which page of the original to use, and how much to turn it. */
export interface PlannedPage {
  /** Zero-based index of the page in the original. The same page may appear more than once. */
  source: number
  /** Extra clockwise turn in degrees, a multiple of 90. Default 0. */
  rotate?: number
}

const normaliseTurn = (degrees: number) => ((degrees % 360) + 360) % 360

function assertQuarterTurn(degrees: number) {
  if (!Number.isInteger(degrees) || degrees % 90 !== 0) {
    throw new ToolError('Pages can only be turned by 90, 180 or 270 degrees.', 'pdf-bad-rotation')
  }
}

/** Keeps the title, author and similar properties when pages move into a new file. */
function carryOverInfo(from: PDFDocument, to: PDFDocument) {
  const { title, author, subject } = {
    title: from.getTitle(),
    author: from.getAuthor(),
    subject: from.getSubject(),
  }
  if (title) to.setTitle(title)
  if (author) to.setAuthor(author)
  if (subject) to.setSubject(subject)
}

/** Builds a new document from a page plan. Used by organize, extract, delete and split. */
async function buildFromPlan(
  source: PDFDocument,
  plan: readonly PlannedPage[],
  options: RunOptions,
): Promise<Uint8Array> {
  const { degrees } = await loadPdfLib()
  const pageCount = source.getPageCount()
  for (const { source: index, rotate = 0 } of plan) {
    if (!Number.isInteger(index) || index < 0 || index >= pageCount) {
      throw new ToolError(
        `Page ${index + 1} does not exist. This PDF has ${pageCount} pages.`,
        'pdf-page-range',
      )
    }
    assertQuarterTurn(rotate)
  }

  const out = await createPdf()
  carryOverInfo(source, out)
  // One batched copy lets pages share fonts and images; repeats of a page are copied again,
  // because two entries must not share one page object (they may be turned differently).
  const unique = [...new Set(plan.map((entry) => entry.source))]
  const firstCopies = new Map(unique.map((index, position) => [index, position]))
  const copies = await out.copyPages(source, unique)
  const taken = new Set<number>()
  for (const [position, entry] of plan.entries()) {
    throwIfAborted(options.signal)
    const page = taken.has(entry.source)
      ? (await out.copyPages(source, [entry.source]))[0]
      : copies[firstCopies.get(entry.source)!]
    taken.add(entry.source)
    if (!page) continue
    if (entry.rotate) page.setRotation(degrees(normaliseTurn(page.getRotation().angle + entry.rotate)))
    out.addPage(page)
    options.onProgress?.((position + 1) / plan.length)
  }
  return savePdf(out)
}

/** Joins PDFs into one, in the order given. */
export async function mergePdfs(inputs: readonly PdfInput[], options: RunOptions = {}): Promise<Uint8Array> {
  if (inputs.length === 0) throw new ToolError('Add at least one PDF to merge.', 'pdf-nothing-to-merge')
  const out = await createPdf()
  for (const [position, input] of inputs.entries()) {
    throwIfAborted(options.signal)
    let source: PDFDocument
    try {
      source = await loadPdf(input)
    } catch (error) {
      if (error instanceof ToolError && inputs.length > 1) {
        throw new ToolError(`File ${position + 1}: ${error.message}`, error.code, { cause: error })
      }
      throw error
    }
    for (const page of await out.copyPages(source, source.getPageIndices())) out.addPage(page)
    options.onProgress?.((position + 1) / inputs.length)
  }
  return savePdf(out)
}

/** How to cut a PDF into several files. */
export type SplitMode =
  /** One file per comma-separated group: `"1-3, 5, 8-"` makes three files. */
  | { type: 'ranges'; ranges: string }
  /** A new file every `pages` pages. */
  | { type: 'every'; pages: number }
  /** One file per page. */
  | { type: 'each' }

export interface SplitPart {
  /** Short text for the file name, like `pages-1-3` or `page-5`. */
  label: string
  /** One-based page numbers in this part. */
  pages: number[]
  bytes: Uint8Array
}

function groupsFor(mode: SplitMode, pageCount: number): number[][] {
  if (mode.type === 'ranges') return parsePageGroups(mode.ranges, pageCount)
  const size = mode.type === 'each' ? 1 : mode.pages
  if (!Number.isInteger(size) || size < 1) {
    throw new ToolError('Enter how many pages each file should have, for example 2.', 'pdf-page-range')
  }
  const pages = allPages(pageCount)
  return Array.from({ length: Math.ceil(pageCount / size) }, (_, index) =>
    pages.slice(index * size, (index + 1) * size),
  )
}

const labelFor = (group: readonly number[]) => {
  const first = group[0]! + 1
  const last = group[group.length - 1]! + 1
  return group.length === 1 ? `page-${first}` : `pages-${first}-${last}`
}

/** Cuts a PDF into several PDFs by ranges, every N pages, or one per page. */
export async function splitPdf(
  bytes: Uint8Array,
  mode: SplitMode,
  options: PagesOptions = {},
): Promise<SplitPart[]> {
  const source = await loadPdf(pdfInput(bytes, options.password))
  const groups = groupsFor(mode, source.getPageCount())
  const parts: SplitPart[] = []
  for (const [position, group] of groups.entries()) {
    throwIfAborted(options.signal)
    const part = await buildFromPlan(
      source,
      group.map((page) => ({ source: page })),
      {},
    )
    parts.push({ label: labelFor(group), pages: group.map((page) => page + 1), bytes: part })
    options.onProgress?.((position + 1) / groups.length)
  }
  return parts
}

/**
 * Builds a PDF from a page plan: reorder, rotate, delete and duplicate pages in one pass.
 * Pages missing from the plan are dropped; pages listed twice are duplicated.
 */
export async function organizePdf(
  bytes: Uint8Array,
  plan: readonly PlannedPage[],
  options: PagesOptions = {},
): Promise<Uint8Array> {
  if (plan.length === 0) throw new ToolError('Keep at least one page in the PDF.', 'pdf-no-pages')
  const source = await loadPdf(pdfInput(bytes, options.password))
  return buildFromPlan(source, plan, options)
}

export interface RotateOptions extends PagesOptions {
  /** Clockwise turn: 90, 180 or 270 (or -90). Added to each page's current rotation. */
  degrees: number
  /** Pages to turn, like `"2-4"`. Default: every page. */
  pages?: string
}

/** Turns pages clockwise without touching anything else in the file. */
export async function rotatePdf(bytes: Uint8Array, options: RotateOptions): Promise<Uint8Array> {
  assertQuarterTurn(options.degrees)
  const { degrees } = await loadPdfLib()
  const doc = await loadPdf(pdfInput(bytes, options.password))
  const targets =
    options.pages === undefined
      ? allPages(doc.getPageCount())
      : parsePageRanges(options.pages, doc.getPageCount())
  for (const [position, index] of targets.entries()) {
    throwIfAborted(options.signal)
    const page = doc.getPage(index)
    page.setRotation(degrees(normaliseTurn(page.getRotation().angle + options.degrees)))
    options.onProgress?.((position + 1) / targets.length)
  }
  return savePdf(doc)
}

export interface PageSelectionOptions extends PagesOptions {
  /** Pages to pick, like `"1-3, 7"`. */
  pages: string
}

/** Removes the chosen pages. */
export async function deletePages(bytes: Uint8Array, options: PageSelectionOptions): Promise<Uint8Array> {
  const source = await loadPdf(pdfInput(bytes, options.password))
  const doomed = new Set(parsePageRanges(options.pages, source.getPageCount()))
  const kept = allPages(source.getPageCount()).filter((index) => !doomed.has(index))
  if (kept.length === 0)
    throw new ToolError('That would delete every page. Keep at least one.', 'pdf-no-pages')
  return buildFromPlan(
    source,
    kept.map((page) => ({ source: page })),
    options,
  )
}

/** Saves the chosen pages as a new PDF, in the order written. */
export async function extractPages(bytes: Uint8Array, options: PageSelectionOptions): Promise<Uint8Array> {
  const source = await loadPdf(pdfInput(bytes, options.password))
  const chosen = parsePageRanges(options.pages, source.getPageCount())
  return buildFromPlan(
    source,
    chosen.map((page) => ({ source: page })),
    options,
  )
}

/** Bundles split parts into one ZIP, named `<baseName>-pages-1-3.pdf` and so on. */
export async function zipSplitParts(parts: readonly SplitPart[], baseName = 'split'): Promise<Uint8Array> {
  const { zipSync } = await import('fflate')
  const files: Record<string, Uint8Array> = {}
  for (const part of parts) files[`${baseName}-${part.label}.pdf`] = part.bytes
  // PDFs are already compressed, so store them as they are.
  return zipSync(files, { level: 0 })
}
