import { type RunOptions, throwIfAborted } from '../../shared/options'
import { pdfInput } from '../shared/load'
import { openPdfjs } from '../shared/pdfjs'
import { allPages, parsePageRanges } from '../shared/ranges'

export interface TextOptions extends RunOptions {
  /** Password that opens the file, if it has one. */
  password?: string
  /** Pages to read, like `"1-3, 7"`. Default: every page. */
  pages?: string
}

export interface PageText {
  /** One-based page number. */
  pageNumber: number
  text: string
}

export interface PdfText {
  /** Pages in the whole file, not only the ones that were read. */
  pageCount: number
  pages: PageText[]
  /** All the read pages joined with blank lines. */
  text: string
  /** False for scanned PDFs, which are pictures with no selectable text. */
  hasText: boolean
}

/** Reads the selectable text of a PDF, page by page, in reading order. */
export async function extractPdfText(bytes: Uint8Array, options: TextOptions = {}): Promise<PdfText> {
  const { doc, close } = await openPdfjs(pdfInput(bytes, options.password))
  try {
    const indexes =
      options.pages === undefined ? allPages(doc.numPages) : parsePageRanges(options.pages, doc.numPages)
    const pages: PageText[] = []
    for (const [position, index] of indexes.entries()) {
      throwIfAborted(options.signal)
      const page = await doc.getPage(index + 1)
      const content = await page.getTextContent()
      const text = content.items
        .map((item) => ('str' in item ? item.str + (item.hasEOL ? '\n' : '') : ''))
        .join('')
        .replace(/[ \t]+\n/g, '\n')
        .trim()
      pages.push({ pageNumber: index + 1, text })
      page.cleanup()
      options.onProgress?.((position + 1) / indexes.length)
    }
    const text = pages.map((page) => page.text).join('\n\n')
    return { pageCount: doc.numPages, pages, text, hasText: text.trim().length > 0 }
  } finally {
    await close()
  }
}
