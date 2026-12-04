import { ToolError } from '../../shared/errors'
import { type RunOptions, throwIfAborted } from '../../shared/options'
import { loadPdf, loadPdfLib, pdfInput, savePdf } from '../shared/load'
import { toPagePlacement, visualSize } from '../shared/placement'

/** Where one signature goes. Drawing or typing the signature is the caller's job. */
export interface SignaturePlacement {
  /** One-based page number. */
  page: number
  /** Distance of the image's left edge from the left of the page as displayed, in points. */
  x: number
  /** Distance of the image's top edge from the top of the page as displayed, in points. */
  y: number
  /** Multiplier of the image's own size (one pixel is one point). Default 1. */
  scale?: number
  /** Width in points; the height follows the image's shape. Wins over `scale`. */
  width?: number
}

export interface SignOptions extends RunOptions {
  /** Password that opens the file, if it has one. The saved result is not encrypted. */
  password?: string
}

const isPng = (bytes: Uint8Array) =>
  bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
const isJpeg = (bytes: Uint8Array) => bytes[0] === 0xff && bytes[1] === 0xd8

/** Stamps a signature picture (PNG with a see-through background works best) onto pages. */
export async function signPdf(
  bytes: Uint8Array,
  signature: Uint8Array,
  placements: SignaturePlacement | readonly SignaturePlacement[],
  options: SignOptions = {},
): Promise<Uint8Array> {
  if (!isPng(signature) && !isJpeg(signature)) {
    throw new ToolError('The signature must be a PNG or JPG picture.', 'pdf-signature-image')
  }
  const list = Array.isArray(placements) ? placements : [placements as SignaturePlacement]
  if (list.length === 0) throw new ToolError('Place the signature on a page first.', 'pdf-no-placement')

  const { degrees } = await loadPdfLib()
  const doc = await loadPdf(pdfInput(bytes, options.password))
  let image: Awaited<ReturnType<typeof doc.embedPng>>
  try {
    image = isPng(signature) ? await doc.embedPng(signature) : await doc.embedJpg(signature)
  } catch (error) {
    throw new ToolError('The signature picture could not be read.', 'pdf-signature-image', { cause: error })
  }

  for (const [position, placement] of list.entries()) {
    throwIfAborted(options.signal)
    const pageCount = doc.getPageCount()
    if (!Number.isInteger(placement.page) || placement.page < 1 || placement.page > pageCount) {
      throw new ToolError(
        `Page ${placement.page} does not exist. This PDF has ${pageCount} pages.`,
        'pdf-page-range',
      )
    }
    const page = doc.getPage(placement.page - 1)
    const width = placement.width ?? image.width * (placement.scale ?? 1)
    const height = (width * image.height) / image.width
    const size = visualSize(page)
    const placed = toPagePlacement(page, { x: placement.x, y: size.height - placement.y - height })
    page.drawImage(image, { x: placed.x, y: placed.y, width, height, rotate: degrees(placed.angle) })
    options.onProgress?.((position + 1) / list.length)
  }
  return savePdf(doc)
}
