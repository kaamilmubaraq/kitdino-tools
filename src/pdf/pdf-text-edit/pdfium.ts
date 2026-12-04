/**
 * Talks to PDFium (through `@embedpdf/pdfium`) to read and rewrite the text objects of a page.
 * Everything here works on raw memory of the WebAssembly module, so each function frees what it takes.
 */
import type { WrappedPdfiumModule } from '@embedpdf/pdfium'
import { ToolError } from '@kitdino/tools/shared/errors'
import {
  chooseStrategy,
  type EditStrategy,
  hexColor,
  standardFontFor,
  type TextRun,
  unsupportedCharacters,
} from './text'

type Pdfium = WrappedPdfiumModule

const OBJECT_TEXT = 1
const FPDF_NO_INCREMENTAL = 2
const WRITE_BLOCK_SIGNATURE = 'iiii'

/** Starts PDFium. `wasmBinary` is the content of `@embedpdf/pdfium/pdfium.wasm`. */
export async function loadPdfium(wasmBinary: ArrayBuffer | Uint8Array): Promise<Pdfium> {
  const { init } = await import('@embedpdf/pdfium')
  const pdfium = await init({ wasmBinary: wasmBinary as ArrayBuffer })
  pdfium.PDFiumExt_Init()
  return pdfium
}

/** A change to one line of text. */
export interface TextEdit {
  /** Zero-based page. */
  page: number
  /** The runs that make up the line, as read: the first gets the new text, the others are removed. */
  runIndexes: number[]
  /** The line's text as it was read. The change is skipped when the file no longer says this. */
  originalText: string
  text: string
}

export interface EditReport {
  applied: number
  /** Edits that were left out, with the reason in plain words. */
  skipped: { edit: TextEdit; reason: string }[]
}

export interface OpenedPdf {
  pageCount: number
  /** The text objects of a page. */
  runs: (page: number) => TextRun[]
  /** Writes the edits into the file and returns how many worked. `decide` picks in-place or built-in font for a line. */
  edit: (edits: readonly TextEdit[], decide?: typeof chooseStrategy) => EditReport
  /** The whole file with the edits, as a fresh PDF. */
  save: () => Uint8Array
  close: () => void
}

const lastErrorMessage = (pdfium: Pdfium) => {
  // FPDF_GetLastError: 4 means a password is needed or wrong.
  const code = pdfium.FPDF_GetLastError()
  if (code === 4) {
    return new ToolError('This PDF is password protected. Enter the password to open it.', 'pdf-encrypted')
  }
  return new ToolError('This file could not be read. It may be damaged or not a PDF.', 'pdf-corrupt')
}

/** Opens a PDF for text editing. Call `close()` when done. */
export function openPdf(pdfium: Pdfium, bytes: Uint8Array, password = ''): OpenedPdf {
  const heap = () => pdfium.pdfium.HEAPU8
  const malloc = (size: number) => pdfium.pdfium.wasmExports.malloc(size)
  const free = (pointer: number) => pdfium.pdfium.wasmExports.free(pointer)
  const readFloat = (pointer: number) => pdfium.pdfium.getValue(pointer, 'float')
  const readInt = (pointer: number) => pdfium.pdfium.getValue(pointer, 'i32')

  /** Runs `use` with `size` bytes of scratch memory, always freed after. */
  const scratch = <T>(size: number, use: (pointer: number) => T): T => {
    const pointer = malloc(size)
    try {
      return use(pointer)
    } finally {
      free(pointer)
    }
  }

  const fileBuffer = malloc(bytes.length)
  heap().set(bytes, fileBuffer)
  const doc = pdfium.FPDF_LoadMemDocument(fileBuffer, bytes.length, password)
  if (!doc) {
    const error = lastErrorMessage(pdfium)
    free(fileBuffer)
    throw error
  }

  const readFontSize = (object: number) =>
    scratch(4, (out) => (pdfium.FPDFTextObj_GetFontSize(object, out) ? readFloat(out) : 12))

  const widestring = (value: string) => {
    const pointer = malloc((value.length + 1) * 2)
    pdfium.pdfium.stringToUTF16(value, pointer, (value.length + 1) * 2)
    return pointer
  }

  const textOf = (object: number, textPage: number) => {
    const size = pdfium.FPDFTextObj_GetText(object, textPage, 0, 0)
    if (size <= 2) return ''
    return scratch(size, (buffer) => {
      pdfium.FPDFTextObj_GetText(object, textPage, buffer, size)
      return pdfium.pdfium.UTF16ToString(buffer)
    })
  }

  const fontName = (font: number) => {
    const size = pdfium.FPDFFont_GetBaseFontName(font, 0, 0)
    if (size <= 1) return ''
    return scratch(size, (buffer) => {
      pdfium.FPDFFont_GetBaseFontName(font, buffer, size)
      return pdfium.pdfium.UTF8ToString(buffer)
    })
  }

  /** Page-space point to a point of the page as shown (turned, cropped), in hundredths of a point. */
  const shown = (page: number, width: number, height: number, x: number, y: number) =>
    scratch(8, (out) => {
      pdfium.FPDF_PageToDevice(
        page,
        0,
        0,
        Math.round(width * 100),
        Math.round(height * 100),
        0,
        x,
        y,
        out,
        out + 4,
      )
      return { x: readInt(out) / 100, y: readInt(out + 4) / 100 }
    })

  const withPage = <T>(index: number, use: (page: number) => T): T => {
    const page = pdfium.FPDF_LoadPage(doc, index)
    if (!page) throw new ToolError(`Page ${index + 1} could not be opened.`, 'pdf-page-open')
    try {
      return use(page)
    } finally {
      pdfium.FPDF_ClosePage(page)
    }
  }

  const readRun = (page: number, textPage: number, index: number, object: number): TextRun | undefined => {
    const text = textOf(object, textPage)
    if (text.trim() === '') return undefined
    const pageWidth = pdfium.FPDF_GetPageWidthF(page)
    const pageHeight = pdfium.FPDF_GetPageHeightF(page)
    const box = scratch(16, (out) => {
      if (!pdfium.FPDFPageObj_GetBounds(object, out, out + 4, out + 8, out + 12)) return undefined
      return {
        left: readFloat(out),
        bottom: readFloat(out + 4),
        right: readFloat(out + 8),
        top: readFloat(out + 12),
      }
    })
    if (!box) return undefined
    const corners = [
      shown(page, pageWidth, pageHeight, box.left, box.bottom),
      shown(page, pageWidth, pageHeight, box.right, box.top),
    ]
    const xs = corners.map((corner) => corner.x)
    const ys = corners.map((corner) => corner.y)
    const fontSize = readFontSize(object)
    const font = pdfium.FPDFTextObj_GetFont(object)
    const color = scratch(16, (out) =>
      pdfium.FPDFPageObj_GetFillColor(object, out, out + 4, out + 8, out + 12)
        ? hexColor(readInt(out), readInt(out + 4), readInt(out + 8))
        : '#000000',
    )
    return {
      index,
      text,
      x: Math.min(...xs),
      y: Math.min(...ys),
      width: Math.max(...xs) - Math.min(...xs),
      height: Math.max(...ys) - Math.min(...ys),
      fontSize,
      fontName: font ? fontName(font) : '',
      fontFlags: font ? pdfium.FPDFFont_GetFlags(font) : 0,
      embedded: font ? pdfium.FPDFFont_GetIsEmbedded(font) === 1 : false,
      color,
    }
  }

  const runs = (index: number): TextRun[] =>
    withPage(index, (page) => {
      const textPage = pdfium.FPDFText_LoadPage(page)
      try {
        const found: TextRun[] = []
        for (let at = 0, count = pdfium.FPDFPage_CountObjects(page); at < count; at++) {
          const object = pdfium.FPDFPage_GetObject(page, at)
          if (pdfium.FPDFPageObj_GetType(object) !== OBJECT_TEXT) continue
          const run = readRun(page, textPage, at, object)
          if (run) found.push(run)
        }
        return found
      } finally {
        pdfium.FPDFText_ClosePage(textPage)
      }
    })

  /** Writes `value` into a new text object that looks like `old`, using a built-in font. Returns it, or undefined. */
  const redraw = (page: number, old: number, run: TextRun, value: string): number | undefined => {
    const created = pdfium.FPDFPageObj_NewTextObj(
      doc,
      standardFontFor(run.fontName, run.fontFlags),
      readFontSize(old),
    )
    if (!created) return undefined
    const text = widestring(value)
    const written = pdfium.FPDFText_SetText(created, text)
    free(text)
    if (!written) {
      pdfium.FPDFPageObj_Destroy(created)
      return undefined
    }
    scratch(16, (colors) => {
      if (pdfium.FPDFPageObj_GetFillColor(old, colors, colors + 4, colors + 8, colors + 12)) {
        pdfium.FPDFPageObj_SetFillColor(
          created,
          readInt(colors),
          readInt(colors + 4),
          readInt(colors + 8),
          readInt(colors + 12),
        )
      }
    })
    scratch(24, (matrix) => {
      if (pdfium.FPDFPageObj_GetMatrix(old, matrix)) pdfium.FPDFPageObj_SetMatrix(created, matrix)
    })
    pdfium.FPDFPage_InsertObject(page, created)
    return created
  }

  const edit = (edits: readonly TextEdit[], decide = chooseStrategy): EditReport => {
    const report: EditReport = { applied: 0, skipped: [] }
    const pages = [...new Set(edits.map((item) => item.page))]
    for (const index of pages) {
      withPage(index, (page) => {
        const textPage = pdfium.FPDFText_LoadPage(page)
        try {
          // Object pointers stay valid while other objects of the page are removed, so find them all first.
          const planned = edits
            .filter((item) => item.page === index)
            .map((item) => ({
              item,
              objects: item.runIndexes.map((at) => pdfium.FPDFPage_GetObject(page, at)),
            }))
          for (const { item, objects } of planned) {
            const runsOfLine = objects.map((object, position) =>
              readRun(page, textPage, item.runIndexes[position]!, object),
            )
            const first = runsOfLine[0]
            const current = runsOfLine
              .filter((run): run is TextRun => run !== undefined)
              .map((run) => run.text)
              .join('')
            if (!first || objects.some((object) => !object)) {
              report.skipped.push({ edit: item, reason: 'This text is no longer on the page.' })
              continue
            }
            if (!sameText(current, item.originalText)) {
              report.skipped.push({ edit: item, reason: 'The page changed after the text was read.' })
              continue
            }
            const strategy: EditStrategy = decide(current, item.text, first.embedded)
            const outcome = strategy === 'in-place' ? writeInPlace(objects[0]!, item.text) : false
            if (outcome) {
              for (const object of objects.slice(1)) removeObject(page, object)
              report.applied++
              continue
            }
            const bad = unsupportedCharacters(item.text)
            if (bad.length > 0) {
              report.skipped.push({
                edit: item,
                reason: `This PDF's font cannot draw ${bad.slice(0, 4).join(' ')}. Use letters that are already in the line, or Latin letters.`,
              })
              continue
            }
            const created = redraw(page, objects[0]!, first, item.text)
            if (!created) {
              report.skipped.push({ edit: item, reason: 'This text could not be changed.' })
              continue
            }
            for (const object of objects) removeObject(page, object)
            report.applied++
          }
          pdfium.FPDFPage_GenerateContent(page)
        } finally {
          pdfium.FPDFText_ClosePage(textPage)
        }
      })
    }
    return report
  }

  const writeInPlace = (object: number, value: string) => {
    const text = widestring(value)
    const written = pdfium.FPDFText_SetText(object, text)
    free(text)
    return written
  }

  const removeObject = (page: number, object: number) => {
    if (pdfium.FPDFPage_RemoveObject(page, object)) pdfium.FPDFPageObj_Destroy(object)
  }

  const save = (): Uint8Array => {
    const chunks: Uint8Array[] = []
    const write = pdfium.pdfium.addFunction((_self: number, data: number, size: number) => {
      chunks.push(heap().slice(data, data + size))
      return 1
    }, WRITE_BLOCK_SIGNATURE)
    // FPDF_FILEWRITE: a version number, then the function PDFium calls for each block it writes.
    const writer = malloc(8)
    pdfium.pdfium.setValue(writer, 1, 'i32')
    pdfium.pdfium.setValue(writer + 4, write, 'i32')
    try {
      if (!pdfium.FPDF_SaveAsCopy(doc, writer, FPDF_NO_INCREMENTAL)) {
        throw new ToolError('The edited PDF could not be saved.', 'pdf-save')
      }
    } finally {
      free(writer)
      pdfium.pdfium.removeFunction(write)
    }
    const out = new Uint8Array(chunks.reduce((total, chunk) => total + chunk.length, 0))
    let offset = 0
    for (const chunk of chunks) {
      out.set(chunk, offset)
      offset += chunk.length
    }
    return out
  }

  return {
    pageCount: pdfium.FPDF_GetPageCount(doc),
    runs,
    edit,
    save,
    close: () => {
      pdfium.FPDF_CloseDocument(doc)
      free(fileBuffer)
    },
  }
}

/** Spacing is not compared: a line is joined from pieces that may or may not carry spaces. */
const sameText = (left: string, right: string) => left.replace(/\s+/g, '') === right.replace(/\s+/g, '')
