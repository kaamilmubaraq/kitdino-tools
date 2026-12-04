import { ToolError } from '../../shared/errors'
import { type RunOptions, throwIfAborted } from '../../shared/options'
import { createPdf, loadPdfLib, savePdf } from '../shared/load'
import { type LayoutOptions, layoutImage, orientationToTurn, readJpegOrientation } from './layout'

export type { LayoutOptions, Orientation, PageSize, Placement } from './layout'
export { layoutImage, readJpegOrientation } from './layout'

export interface ImagesToPdfOptions extends RunOptions, Partial<LayoutOptions> {}

const isPng = (bytes: Uint8Array) =>
  bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
const isJpeg = (bytes: Uint8Array) => bytes[0] === 0xff && bytes[1] === 0xd8

/**
 * Puts one picture on each page of a new PDF, in the order given.
 * Takes JPG and PNG bytes; for WebP and other formats convert first (see `toSupportedImage` in `./web`).
 * Photos stored sideways by a phone are turned upright.
 */
export async function imagesToPdf(
  images: readonly Uint8Array[],
  options: ImagesToPdfOptions = {},
): Promise<Uint8Array> {
  if (images.length === 0) throw new ToolError('Add at least one picture first.', 'pdf-no-images')
  const { pageSize = 'a4', orientation = 'auto', margin = pageSize === 'fit' ? 0 : 36 } = options
  const { degrees } = await loadPdfLib()
  const doc = await createPdf()

  for (const [position, bytes] of images.entries()) {
    throwIfAborted(options.signal)
    const jpeg = isJpeg(bytes)
    if (!jpeg && !isPng(bytes)) {
      throw new ToolError(
        `Picture ${position + 1} is not a JPG or PNG. Convert it first, or use a JPG or PNG.`,
        'pdf-image-format',
      )
    }
    let image: Awaited<ReturnType<typeof doc.embedPng>>
    try {
      image = jpeg ? await doc.embedJpg(bytes) : await doc.embedPng(bytes)
    } catch (error) {
      throw new ToolError(
        `Picture ${position + 1} could not be read. It may be damaged.`,
        'pdf-image-corrupt',
        { cause: error },
      )
    }

    const turn = jpeg ? orientationToTurn(readJpegOrientation(bytes)) : 0
    const sideways = turn === 90 || turn === 270
    const box = layoutImage(sideways ? image.height : image.width, sideways ? image.width : image.height, {
      pageSize,
      orientation,
      margin,
    })
    const page = doc.addPage([box.pageWidth, box.pageHeight])
    // Size of the picture before turning; pdf-lib turns counter-clockwise around its bottom-left corner.
    const across = sideways ? box.height : box.width
    const up = sideways ? box.width : box.height
    const corner = {
      0: { x: box.x, y: box.y },
      90: { x: box.x, y: box.y + across },
      180: { x: box.x + across, y: box.y + up },
      270: { x: box.x + up, y: box.y },
    }[turn]
    page.drawImage(image, { ...corner, width: across, height: up, rotate: degrees(-turn) })
    options.onProgress?.((position + 1) / images.length)
  }
  return savePdf(doc)
}

/** One page turned into a picture. */
export interface RenderedPage {
  /** One-based page number. */
  pageNumber: number
  width: number
  height: number
  mimeType: string
  blob: Blob
}

/** Pixel size to draw a page at, given its size in points, a resolution, and a pixel budget. */
export function planRender(
  pageWidthPoints: number,
  pageHeightPoints: number,
  dpi: number,
  maxPixels: number,
): { scale: number; width: number; height: number } {
  let scale = dpi / 72
  const pixels = pageWidthPoints * scale * (pageHeightPoints * scale)
  if (pixels > maxPixels) scale *= Math.sqrt(maxPixels / pixels)
  return {
    scale,
    width: Math.max(1, Math.round(pageWidthPoints * scale)),
    height: Math.max(1, Math.round(pageHeightPoints * scale)),
  }
}

const EXTENSIONS: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }

/** Bundles rendered pages into one ZIP file, named `<baseName>-page-001.png` and so on. */
export async function zipRenderedPages(
  pages: readonly RenderedPage[],
  baseName = 'page',
  options: RunOptions = {},
): Promise<Uint8Array> {
  const { zipSync } = await import('fflate')
  const digits = Math.max(3, String(pages.at(-1)?.pageNumber ?? 0).length)
  const files: Record<string, Uint8Array> = {}
  for (const [position, page] of pages.entries()) {
    throwIfAborted(options.signal)
    const name = `${baseName}-page-${String(page.pageNumber).padStart(digits, '0')}.${EXTENSIONS[page.mimeType] ?? 'png'}`
    files[name] = new Uint8Array(await page.blob.arrayBuffer())
    options.onProgress?.((position + 1) / pages.length)
  }
  // Pictures are already compressed, so store them as they are.
  return zipSync(files, { level: 0 })
}
