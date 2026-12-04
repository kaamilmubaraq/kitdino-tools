/**
 * pdf-ocr: make a scanned PDF searchable.
 *
 * Each page is drawn to a picture (pdf.js), a reader finds the words (tesseract.js, `../../image/ocr`), and the words
 * go back onto the *original* page as an invisible text layer (pdf-lib). The scan keeps its exact look and size; you
 * can now search it, select text and copy it.
 *
 * This file is the pure part: option checking, the page loop (with the page source and the reader passed in, so it is
 * tested without a browser) and the PDF assembly. Browser parts: `web.ts` and `worker.ts`.
 */

import { loadPdf, loadPdfLib, type PdfInput, savePdf } from '@kitdino/tools/pdf/shared/load'
import { toPagePlacement, visualSize } from '@kitdino/tools/pdf/shared/placement'
import { allPages, parsePageRanges } from '@kitdino/tools/pdf/shared/ranges'
import { ToolError } from '@kitdino/tools/shared/errors'
import { type RunOptions, throwIfAborted } from '@kitdino/tools/shared/options'
import { checkLanguages } from '../../image/ocr'

/** Page picture resolutions. 200 is the sweet spot between accuracy and speed for office scans. */
export const OCR_DPI_CHOICES = [150, 200, 300] as const
export type OcrDpi = (typeof OCR_DPI_CHOICES)[number]
export const DEFAULT_OCR_DPI: OcrDpi = 200

/** Largest page picture, in pixels. Bigger pages are drawn at a lower resolution. */
export const MAX_OCR_PIXELS = 20_000_000

/** A page with at least this many characters of selectable text already counts as text, not a scan. */
export const TEXT_PAGE_MIN_CHARS = 30

export const pageHasText = (text: string): boolean => text.replace(/\s+/g, '').length >= TEXT_PAGE_MIN_CHARS

export interface PdfOcrOptions extends RunOptions {
  /** Tesseract language codes. Default: English. */
  languages?: readonly string[]
  dpi?: OcrDpi
  /** Pages to read, like `"1-3, 7"`. Default: every page. */
  pages?: string
  /** Leave pages that already have selectable text alone. Default true. */
  skipTextPages?: boolean
  /** Password that opens the file, if it has one. */
  password?: string
}

export interface ResolvedPdfOcrOptions {
  languages: string[]
  dpi: OcrDpi
  pages: string | undefined
  skipTextPages: boolean
}

/** Checks the options, fills in defaults and throws a friendly `ToolError` for bad values. */
export const resolvePdfOcrOptions = (options: PdfOcrOptions): ResolvedPdfOcrOptions => {
  const dpi = options.dpi ?? DEFAULT_OCR_DPI
  if (!OCR_DPI_CHOICES.includes(dpi)) {
    throw new ToolError(`Choose a resolution of ${OCR_DPI_CHOICES.join(', ')} dpi.`, 'ocr-dpi')
  }
  return {
    languages: checkLanguages(options.languages ?? ['eng']),
    dpi,
    pages: options.pages?.trim() || undefined,
    skipTextPages: options.skipTextPages ?? true,
  }
}

/** The pages to read, as one-based numbers, in order. */
export const pagesToRead = (pageCount: number, pages: string | undefined): number[] =>
  (pages === undefined ? allPages(pageCount) : parsePageRanges(pages, pageCount)).map((index) => index + 1)

/** Where the pages come from. `web.ts` makes one with pdf.js. */
export interface PageSource {
  pageCount: number
  /** The selectable text a page already has. */
  inspect: (pageNumber: number) => Promise<{ text: string }>
  /** The page as a picture at the given resolution. */
  render: (pageNumber: number, dpi: number) => Promise<Blob>
}

/** What reads a page picture. `createOcr()` from `../../image/ocr/web` makes one. */
export interface PageReader {
  readForPdf: (image: Blob, title?: string) => Promise<{ text: string; confidence: number; pdf: Uint8Array }>
}

export interface PageOcr {
  /** One-based. */
  pageNumber: number
  text: string
  /** 0 to 100. Missing for pages that were skipped. */
  confidence?: number
  /** A text-only PDF page the same shape as the page, with the invisible text. Missing for skipped pages. */
  overlay?: Uint8Array
  /** The page already had text and was left as it is. */
  skipped: boolean
}

export interface OcrPagesOptions extends RunOptions {
  pages: readonly number[]
  dpi: number
  skipTextPages: boolean
  title?: string
  /** Called after each page with the number of pages finished and the total. */
  onPage?: (done: number, total: number) => void
}

/** Reads the chosen pages one by one. Stops quickly when `signal` aborts. */
export async function ocrPages(
  source: PageSource,
  reader: PageReader,
  options: OcrPagesOptions,
): Promise<PageOcr[]> {
  const { pages, signal } = options
  const results: PageOcr[] = []
  for (const [index, pageNumber] of pages.entries()) {
    throwIfAborted(signal)
    const { text: existing } = await source.inspect(pageNumber)
    if (options.skipTextPages && pageHasText(existing)) {
      results.push({ pageNumber, text: existing.trim(), skipped: true })
    } else {
      const image = await source.render(pageNumber, options.dpi)
      throwIfAborted(signal)
      const read = await reader.readForPdf(image, options.title)
      results.push({
        pageNumber,
        text: read.text,
        confidence: read.confidence,
        overlay: read.pdf,
        skipped: false,
      })
    }
    options.onProgress?.((index + 1) / pages.length)
    options.onPage?.(index + 1, pages.length)
  }
  return results
}

/**
 * Puts each page's invisible text onto the original page. The original keeps its content, size and rotation.
 * Pages without an overlay are copied untouched.
 */
export async function assembleSearchablePdf(
  original: PdfInput,
  pages: readonly PageOcr[],
  options: RunOptions & { title?: string } = {},
): Promise<Uint8Array> {
  const withText = pages.filter((page): page is PageOcr & { overlay: Uint8Array } => Boolean(page.overlay))
  if (withText.length === 0) {
    throw new ToolError('There was no scanned page to read in this PDF.', 'ocr-nothing-to-do')
  }
  const { degrees } = await loadPdfLib()
  const doc = await loadPdf(original)
  const all = doc.getPages()
  for (const [index, { pageNumber, overlay }] of withText.entries()) {
    throwIfAborted(options.signal)
    const page = all[pageNumber - 1]
    if (!page) throw new ToolError(`Page ${pageNumber} does not exist in this PDF.`, 'pdf-page-range')
    const [embedded] = await doc.embedPdf(overlay)
    if (!embedded) continue
    const { width, height } = visualSize(page)
    const { x, y, angle } = toPagePlacement(page, { x: 0, y: 0 })
    page.drawPage(embedded, { x, y, width, height, rotate: degrees(angle) })
    options.onProgress?.((index + 1) / withText.length)
  }
  if (options.title) doc.setTitle(options.title)
  return savePdf(doc)
}

/** The page texts as one document. `markPages` puts a `--- Page 3 ---` line before each page. */
export const joinPageText = (pages: readonly PageOcr[], markPages = false): string =>
  pages
    .map((page) => (markPages ? `--- Page ${page.pageNumber} ---\n${page.text}` : page.text))
    .join('\n\n')
    .trim()

/** Average confidence over the pages that were read (0 to 100), or undefined when none was. */
export const averageConfidence = (pages: readonly PageOcr[]): number | undefined => {
  const read = pages.flatMap((page) => (page.confidence === undefined ? [] : [page.confidence]))
  return read.length ? Math.round(read.reduce((sum, value) => sum + value, 0) / read.length) : undefined
}

/** `scan.pdf` gives `scan-searchable.pdf` or `scan.txt`. */
export const ocrPdfName = (name: string, kind: 'pdf' | 'txt'): string => {
  const stem = name.replace(/^.*[\\/]/, '').replace(/\.[^.]+$/, '') || 'document'
  return kind === 'pdf' ? `${stem}-searchable.pdf` : `${stem}.txt`
}
