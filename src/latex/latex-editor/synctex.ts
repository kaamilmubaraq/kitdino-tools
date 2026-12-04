import { gunzipSync, strFromU8 } from 'fflate'

/** A text box TeX placed on a page, in PDF points from the page's top left corner. */
interface Box {
  page: number
  file: string
  line: number
  x: number
  y: number
  width: number
  height: number
}

export interface SyncData {
  boxes: Box[]
}

export interface SourcePosition {
  file: string
  line: number
}

export interface PdfPosition {
  page: number
  x: number
  y: number
  width: number
  height: number
}

const BP_PER_TEX_POINT = 72 / 72.27

const projectPath = (raw: string) =>
  raw
    .replace(/^\/home\/web_user\/project_dir\//, '')
    .replace(/^(\.\/)+/, '')
    .replaceAll('\\', '/')

/**
 * Reads SyncTeX data (the `.synctex.gz` file TeX writes) into the boxes that link the PDF to the source lines.
 * Returns an empty set when the data cannot be read, so jumping simply does nothing.
 */
export function parseSynctex(gzipped: Uint8Array): SyncData {
  let text: string
  try {
    text = strFromU8(gunzipSync(gzipped))
  } catch {
    return { boxes: [] }
  }
  const files = new Map<number, string>()
  const boxes: Box[] = []
  const unit = Number(/^Magnification:(\d+)/m.exec(text)?.[1] ?? 1000)
  const scale = Number(/^Unit:(\d+)/m.exec(text)?.[1] ?? 1)
  const xOffset = Number(/^X Offset:(-?\d+)/m.exec(text)?.[1] ?? 0)
  const yOffset = Number(/^Y Offset:(-?\d+)/m.exec(text)?.[1] ?? 0)
  const toBp = (sp: number) => ((sp * scale * unit) / 1000 / 65536) * BP_PER_TEX_POINT
  const offsetBp = (sp: number) => (sp / 65536) * BP_PER_TEX_POINT
  let page = 0

  for (const line of text.split('\n')) {
    const input = /^Input:(\d+):(.*)$/.exec(line)
    if (input) {
      files.set(Number(input[1]), projectPath(input[2] ?? ''))
      continue
    }
    const sheet = /^\{(\d+)/.exec(line)
    if (sheet) {
      page = Number(sheet[1])
      continue
    }
    // Only horizontal boxes `(` say where a line of text sits; `h`, `[` and the other records are empty or whole pages.
    const box = /^\((\d+),(\d+):(-?\d+),(-?\d+):(-?\d+),(-?\d+),(-?\d+)/.exec(line)
    if (box && page > 0) {
      const [, tag, row, x, y, width, height, depth] = box.map(Number) as number[]
      const file = files.get(tag as number)
      if (!file || !row || (width as number) <= 0 || (height as number) + (depth as number) <= 0) continue
      boxes.push({
        page,
        file,
        line: row,
        x: toBp(x as number) + offsetBp(xOffset),
        y: toBp((y as number) - (height as number)) + offsetBp(yOffset),
        width: toBp(width as number),
        height: toBp((height as number) + (depth as number)),
      })
    }
  }
  return { boxes }
}

/** The source line behind a point on a PDF page (the smallest text box that holds the point). */
export function pdfToSource(data: SyncData, page: number, x: number, y: number): SourcePosition | undefined {
  let best: Box | undefined
  for (const box of data.boxes) {
    if (box.page !== page) continue
    if (x < box.x || x > box.x + box.width || y < box.y || y > box.y + box.height) continue
    if (!best || box.width * box.height < best.width * best.height) best = box
  }
  return best && { file: best.file, line: best.line }
}

/**
 * Where a source line landed in the PDF. TeX tags a paragraph with the line where it ended, so the first line at or
 * after the wanted one is the best match; with none, the nearest line before it.
 */
export function sourceToPdf(data: SyncData, file: string, line: number): PdfPosition | undefined {
  const rank = (row: number) => (row >= line ? row - line : Number.MAX_SAFE_INTEGER / 2 + (line - row))
  let best: Box | undefined
  for (const box of data.boxes) {
    if (box.file !== file) continue
    if (!best || rank(box.line) < rank(best.line)) best = box
  }
  return best && { page: best.page, x: best.x, y: best.y, width: best.width, height: best.height }
}
