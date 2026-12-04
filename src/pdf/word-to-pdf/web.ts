/**
 * word-to-pdf in the browser: reads a .docx with mammoth (BSD-2-Clause), lays it out with `./layout` and draws
 * it with pdf-lib (MIT) in the PDF standard fonts. Also builds the page for the browser's own print route.
 *
 * Works in a Web Worker. Pictures other than PNG and JPEG are converted with `createImageBitmap` and
 * `OffscreenCanvas`; formats the browser cannot open (Word's EMF and WMF) are skipped and counted.
 *
 * mammoth, pdf-lib and htmlparser2 are imported inside the functions, so a page loads them only when work starts.
 */

import { ToolError } from '@kitdino/tools/shared/errors'
import type { RunOptions } from '@kitdino/tools/shared/options'
import {
  type Block,
  checkDocx,
  type DocxOptions,
  htmlToBlocks,
  type ImageBlock,
  pageGeometry,
  resolveOptions,
  STYLE_MAP,
} from './index'
import { type Command, layoutDocument } from './layout'

export interface ConvertResult {
  pdf: Uint8Array
  pages: number
  /** The HTML mammoth wrote. The print route draws this. */
  html: string
  /** Distinct characters the standard PDF fonts cannot draw. They show as "?" in `pdf`. */
  missing: string[]
  /** Pictures that could not be shown (formats browsers cannot open). */
  skippedImages: number
  /** Things in the document mammoth could not convert (text boxes, charts, some styles). */
  warnings: string[]
}

/** Reads a .docx and returns its HTML, plus mammoth's notes about what it could not convert. */
export async function docxToHtml(bytes: Uint8Array): Promise<{ html: string; warnings: string[] }> {
  checkDocx(bytes)
  const mammoth = (await import('mammoth')).default
  try {
    // mammoth reads `arrayBuffer` in the browser and `buffer` in Node; the same bytes go to both.
    const result = await mammoth.convertToHtml({ arrayBuffer: bytes, buffer: bytes } as never, {
      styleMap: [...STYLE_MAP],
      convertImage: mammoth.images.dataUri,
    })
    const warnings = [...new Set(result.messages.filter((m) => m.type === 'warning').map((m) => m.message))]
    return { html: result.value, warnings }
  } catch (error) {
    throw new ToolError(
      'We could not read this document. It may be damaged or password protected.',
      'docx-unreadable',
      { cause: error },
    )
  }
}

const dataUriBytes = (src: string): { mime: string; bytes: Uint8Array } | undefined => {
  const match = /^data:([^;,]+);base64,(.*)$/s.exec(src)
  if (!match) return undefined
  const binary = atob(match[2] ?? '')
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return { mime: match[1] ?? '', bytes }
}

/** PNG or JPEG bytes for a picture, converting other formats through a canvas. `undefined` when it cannot be read. */
const embeddable = async (
  src: string,
): Promise<{ kind: 'png' | 'jpg'; bytes: Uint8Array; width: number; height: number } | undefined> => {
  const data = dataUriBytes(src)
  if (!data) return undefined
  const sizeOf = async (blob: Blob) => {
    const bitmap = await createImageBitmap(blob)
    const size = { width: bitmap.width, height: bitmap.height }
    bitmap.close()
    return size
  }
  try {
    if (data.mime === 'image/png' || data.mime === 'image/jpeg' || data.mime === 'image/jpg') {
      const kind = data.mime === 'image/png' ? 'png' : 'jpg'
      return {
        kind,
        bytes: data.bytes,
        ...(await sizeOf(new Blob([data.bytes as BlobPart], { type: data.mime }))),
      }
    }
    const bitmap = await createImageBitmap(new Blob([data.bytes as BlobPart], { type: data.mime }))
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0)
    const png = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer())
    const size = { width: bitmap.width, height: bitmap.height }
    bitmap.close()
    return { kind: 'png', bytes: png, ...size }
  } catch {
    return undefined
  }
}

/** Reads a .docx and writes a PDF with selectable text, links, lists, tables and pictures. */
export async function convertDocx(
  bytes: Uint8Array,
  given: Partial<DocxOptions> = {},
  run: RunOptions = {},
): Promise<ConvertResult> {
  const options = resolveOptions(given)
  const geometry = pageGeometry(options)
  const { html, warnings } = await docxToHtml(bytes)
  run.signal?.throwIfAborted()
  run.onProgress?.(0.3)

  const parsed = htmlToBlocks(html)
  const { PDFDocument, PDFString, StandardFonts, grayscale } = await import('@cantoo/pdf-lib')
  const pdf = await PDFDocument.create()
  pdf.setCreator('kitdino')

  // Pictures: embed each once, learn its size, and drop the ones that cannot be shown.
  const pictures = new Map<string, Awaited<ReturnType<typeof pdf.embedPng>>>()
  let skippedImages = 0
  const blocks: Block[] = []
  for (const block of parsed.blocks) {
    if (block.kind !== 'image') {
      blocks.push(block)
      continue
    }
    const found = await embeddable(block.src)
    if (!found) {
      skippedImages++
      continue
    }
    const image = found.kind === 'png' ? await pdf.embedPng(found.bytes) : await pdf.embedJpg(found.bytes)
    pictures.set(block.src, image)
    blocks.push({ ...block, width: found.width, height: found.height } satisfies ImageBlock)
  }
  run.signal?.throwIfAborted()
  run.onProgress?.(0.5)

  const names =
    options.font === 'serif'
      ? ([
          StandardFonts.TimesRoman,
          StandardFonts.TimesRomanBold,
          StandardFonts.TimesRomanItalic,
          StandardFonts.TimesRomanBoldItalic,
        ] as const)
      : ([
          StandardFonts.Helvetica,
          StandardFonts.HelveticaBold,
          StandardFonts.HelveticaOblique,
          StandardFonts.HelveticaBoldOblique,
        ] as const)
  const [regular, bold, italic, boldItalic] = await Promise.all(names.map((name) => pdf.embedFont(name)))
  const fontFor = (isBold: boolean, isItalic: boolean) =>
    (isBold ? (isItalic ? boldItalic : bold) : isItalic ? italic : regular) ?? regular

  const laidOut = layoutDocument(
    blocks,
    geometry,
    options,
    (text, isBold, isItalic, size) => fontFor(isBold, isItalic)?.widthOfTextAtSize(text, size) ?? 0,
  )

  for (const [index, commands] of laidOut.pages.entries()) {
    run.signal?.throwIfAborted()
    const page = pdf.addPage([geometry.pageWidth, geometry.pageHeight])
    const flip = (y: number) => geometry.pageHeight - y
    for (const command of commands as Command[]) {
      if (command.kind === 'text') {
        const font = fontFor(command.bold, command.italic)
        if (!font) continue
        page.drawText(command.text, { x: command.x, y: flip(command.y), size: command.size, font })
        const width = font.widthOfTextAtSize(command.text, command.size)
        if (command.underline) {
          page.drawLine({
            start: { x: command.x, y: flip(command.y) - command.size * 0.12 },
            end: { x: command.x + width, y: flip(command.y) - command.size * 0.12 },
            thickness: command.size * 0.06,
          })
        }
        if (command.strike) {
          page.drawLine({
            start: { x: command.x, y: flip(command.y) + command.size * 0.3 },
            end: { x: command.x + width, y: flip(command.y) + command.size * 0.3 },
            thickness: command.size * 0.06,
          })
        }
        if (command.link) {
          const annotation = pdf.context.register(
            pdf.context.obj({
              Type: 'Annot',
              Subtype: 'Link',
              Rect: [
                command.x,
                flip(command.y) - command.size * 0.25,
                command.x + width,
                flip(command.y) + command.size * 0.85,
              ],
              Border: [0, 0, 0],
              A: { Type: 'Action', S: 'URI', URI: PDFString.of(command.link) },
            }),
          )
          page.node.addAnnot(annotation)
        }
      } else if (command.kind === 'line') {
        page.drawLine({
          start: { x: command.x1, y: flip(command.y1) },
          end: { x: command.x2, y: flip(command.y2) },
          thickness: command.width,
          color: grayscale(command.grey),
        })
      } else if (command.kind === 'rect') {
        page.drawRectangle({
          x: command.x,
          y: flip(command.y + command.height),
          width: command.width,
          height: command.height,
          color: grayscale(command.fill),
        })
      } else {
        const image = pictures.get(command.src)
        if (image)
          page.drawImage(image, {
            x: command.x,
            y: flip(command.y + command.height),
            width: command.width,
            height: command.height,
          })
      }
    }
    run.onProgress?.(0.5 + (0.5 * (index + 1)) / laidOut.pages.length)
  }

  return {
    pdf: await pdf.save(),
    pages: laidOut.pages.length,
    html,
    missing: parsed.missing,
    skippedImages,
    warnings,
  }
}
