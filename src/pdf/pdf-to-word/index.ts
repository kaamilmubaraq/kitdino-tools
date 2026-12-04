import { pdfInput } from '@kitdino/tools/pdf/shared/load'
import { openPdfjs } from '@kitdino/tools/pdf/shared/pdfjs'
import { allPages, parsePageRanges } from '@kitdino/tools/pdf/shared/ranges'
import { ToolError } from '@kitdino/tools/shared/errors'
import { type RunOptions, throwIfAborted } from '@kitdino/tools/shared/options'
import { type DocxOptions, writeDocx } from './docx'
import { readPage } from './extract'
import { analyzePages, type LayoutStats, type PageInput } from './layout'

export type { LayoutStats as PdfToDocxStats } from './layout'

export interface PdfToDocxOptions extends RunOptions, DocxOptions {
  /** Password that opens the file, if it has one. */
  password?: string
  /** Pages to convert, like `"1-3, 7"`. Default: every page. */
  pages?: string
  /** Carry pictures over. Default true. */
  includeImages?: boolean
}

export interface PdfToDocxResult {
  /** The Word file, or `null` when the PDF has no selectable text (a scan): use OCR first. */
  bytes: Uint8Array | null
  /** Pages in the whole file. */
  pageCount: number
  /** Pages that were converted. */
  pagesConverted: number
  /** False for scanned PDFs, which are pictures with no selectable text. */
  hasText: boolean
  imagesIncluded: number
  /** Pictures we found but could not carry over (rotated, masks, unsupported). */
  imagesSkipped: number
  stats: LayoutStats
}

/**
 * Turns a PDF into an editable Word (.docx) file: text in reading order, headings picked by font
 * size, paragraphs, bullet and numbered lists, simple tables and pictures.
 *
 * Layout is rebuilt from where the text sits, so complex pages (several columns, text boxes,
 * forms) are approximated. Scanned PDFs have no text to read: `hasText` is false and `bytes` null.
 */
export async function convertPdfToDocx(
  bytes: Uint8Array,
  options: PdfToDocxOptions = {},
): Promise<PdfToDocxResult> {
  const { includeImages = true } = options
  const { doc, close } = await openPdfjs(pdfInput(bytes, options.password))
  try {
    const indexes =
      options.pages === undefined ? allPages(doc.numPages) : parsePageRanges(options.pages, doc.numPages)
    const pages: PageInput[] = []
    let imagesSkipped = 0
    for (const [position, index] of indexes.entries()) {
      throwIfAborted(options.signal)
      const page = await doc.getPage(index + 1)
      try {
        const content = await readPage(page, includeImages)
        imagesSkipped += content.imagesSkipped
        pages.push({
          pageNumber: index + 1,
          width: content.width,
          height: content.height,
          pieces: content.pieces,
          images: content.images,
        })
      } finally {
        page.cleanup()
      }
      options.onProgress?.(((position + 1) / indexes.length) * 0.85)
    }

    const hasText = pages.some((page) => page.pieces.some((piece) => piece.text.trim() !== ''))
    const empty: LayoutStats = {
      headings: 0,
      paragraphs: 0,
      listItems: 0,
      tables: 0,
      images: 0,
      headersRemoved: 0,
    }
    if (!hasText) {
      return {
        bytes: null,
        pageCount: doc.numPages,
        pagesConverted: pages.length,
        hasText: false,
        imagesIncluded: 0,
        imagesSkipped,
        stats: empty,
      }
    }

    throwIfAborted(options.signal)
    const model = analyzePages(pages)
    if (model.blocks.length === 0) {
      throw new ToolError('We could not find any text to convert on these pages.', 'pdf-convert-empty')
    }
    const docx = await writeDocx(model, {
      ...(options.keepPageBreaks === undefined ? {} : { keepPageBreaks: options.keepPageBreaks }),
    })
    options.onProgress?.(1)
    return {
      bytes: docx,
      pageCount: doc.numPages,
      pagesConverted: pages.length,
      hasText: true,
      imagesIncluded: model.stats.images,
      imagesSkipped,
      stats: model.stats,
    }
  } finally {
    await close()
  }
}
