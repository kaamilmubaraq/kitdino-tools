/// <reference path="./jscanify.d.ts" />
/**
 * document-scanner in the browser: finds the page in a photo, flattens it, filters it and puts pages in a PDF.
 *
 * Edge detection uses jscanify (MIT), which runs OpenCV.js (Apache-2.0). OpenCV is about 11 MB; it is loaded the
 * first time a photo is read, never before, and it is part of the site (no CDN, so it also works offline).
 * Flattening is OpenCV's perspective warp. Filters are in `./index`. PDF pages are made with pdf-lib.
 *
 * Needs `createImageBitmap` and `OffscreenCanvas` (page or Web Worker).
 */

import { ToolError } from '@kitdino/tools/shared/errors'
import opencv from '@techstark/opencv-js'
import {
  applyFilter,
  type Corners,
  EXPORT_SIDE,
  type FilterId,
  isBelievablePage,
  MAX_SOURCE_SIDE,
  orderCorners,
  outputSize,
  type PageSize,
  type Point,
  planPdfPage,
  type Rotation,
  toPixels,
  wholePicture,
} from './index'

type Cv = typeof import('@techstark/opencv-js')

/**
 * OpenCV's export has a `then` method that never calls back, so awaiting it, returning it from a promise or passing it
 * to `Promise.all` would wait forever. It is imported statically (this file only loads inside the scanner's worker) and
 * always travels inside a box.
 */
interface OpenCv {
  cv: Cv
}

let loading: Promise<OpenCv> | undefined

/** Starts OpenCV once and waits for its WebAssembly. jscanify reads it from the global `cv`. */
export const loadOpenCv = (): Promise<OpenCv> => {
  loading ??= new Promise<OpenCv>((resolve) => {
    const loaded = opencv as unknown as Cv
    const ready = () => {
      ;(globalThis as unknown as { cv: Cv }).cv = loaded
      resolve({ cv: loaded })
    }
    if (loaded.Mat) ready()
    else (loaded as unknown as { onRuntimeInitialized: () => void }).onRuntimeInitialized = ready
  }).catch((error) => {
    loading = undefined
    throw new ToolError(
      'We could not start the page scanner. Reload the page and try again.',
      'scan-engine',
      { cause: error },
    )
  })
  return loading
}

/* ---------------------------------------------------------------------------------------------
 * Pictures
 * ------------------------------------------------------------------------------------------- */

interface Picture {
  canvas: OffscreenCanvas
  width: number
  height: number
}

/** Reads a photo upright (camera rotation applied) and no bigger than `maxSide` on its long side. */
const readPicture = async (file: Blob, maxSide: number): Promise<Picture> => {
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch (error) {
    throw new ToolError(
      'We could not open this photo. It may be damaged or not a picture.',
      'scan-unreadable',
      { cause: error },
    )
  }
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
  const width = Math.max(1, Math.round(bitmap.width * scale))
  const height = Math.max(1, Math.round(bitmap.height * scale))
  const canvas = new OffscreenCanvas(width, height)
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) throw new ToolError('This browser cannot draw pictures here.', 'scan-canvas')
  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()
  return { canvas, width, height }
}

const imageData = (canvas: OffscreenCanvas): ImageData =>
  (canvas.getContext('2d') as OffscreenCanvasRenderingContext2D).getImageData(
    0,
    0,
    canvas.width,
    canvas.height,
  )

/* ---------------------------------------------------------------------------------------------
 * Finding the page
 * ------------------------------------------------------------------------------------------- */

/** The photo is shrunk to this before searching for edges: faster, and fine detail only gets in the way. */
const DETECT_SIDE = 700

export interface Detection {
  /** The page's corners as 0 to 1 of the photo, or `null` when no page was found. */
  corners: Corners | null
  /** Size of the upright photo in pixels (so the page can draw it at the right proportions). */
  width: number
  height: number
}

/** Finds the biggest four-sided shape in a photo: the page. */
export async function detectPage(file: Blob): Promise<Detection> {
  const [{ cv }, { default: Jscanify }] = await Promise.all([loadOpenCv(), import('jscanify/client')])
  const { canvas, width, height } = await readPicture(file, DETECT_SIDE)
  const full = await readPicture(file, 1)
  const mat = cv.matFromImageData(imageData(canvas))
  try {
    const scanner = new Jscanify()
    const contour = scanner.findPaperContour(mat)
    if (!contour) return { corners: null, width, height }
    try {
      const found = scanner.getCornerPoints(contour)
      const points = [
        found.topLeftCorner,
        found.topRightCorner,
        found.bottomRightCorner,
        found.bottomLeftCorner,
      ]
      if (!points.every((point): point is Point => point !== undefined))
        return { corners: null, width, height }
      const ordered = orderCorners(points.map((point) => ({ x: point.x / width, y: point.y / height })))
      return { corners: isBelievablePage(ordered) ? ordered : null, width: full.width, height: full.height }
    } finally {
      contour.delete()
    }
  } finally {
    mat.delete()
  }
}

/* ---------------------------------------------------------------------------------------------
 * Flattening
 * ------------------------------------------------------------------------------------------- */

export interface RenderOptions {
  filter: FilterId
  rotation: Rotation
  /** Longest side of the result in pixels. */
  maxSide: number
  /** JPEG quality, 0 to 1. */
  quality?: number
}

export interface Rendered {
  blob: Blob
  width: number
  height: number
}

const isWhole = (corners: Corners): boolean =>
  (['tl', 'tr', 'br', 'bl'] as const).every((key) => {
    const whole = wholePicture()[key]
    return Math.abs(corners[key].x - whole.x) < 1e-3 && Math.abs(corners[key].y - whole.y) < 1e-3
  })

/** Cuts the page out of a photo, straightens it, applies the filter and the turn, and returns a JPEG. */
export async function renderPage(file: Blob, corners: Corners, options: RenderOptions): Promise<Rendered> {
  const picture = await readPicture(file, MAX_SOURCE_SIDE)
  let flat: ImageData
  if (isWhole(corners)) {
    const scale = Math.min(1, options.maxSide / Math.max(picture.width, picture.height))
    const width = Math.max(1, Math.round(picture.width * scale))
    const height = Math.max(1, Math.round(picture.height * scale))
    const canvas = new OffscreenCanvas(width, height)
    const context = canvas.getContext('2d', { willReadFrequently: true }) as OffscreenCanvasRenderingContext2D
    context.drawImage(picture.canvas, 0, 0, width, height)
    flat = context.getImageData(0, 0, width, height)
  } else {
    const { cv } = await loadOpenCv()
    const pixels = toPixels(corners, picture.width, picture.height)
    const size = outputSize(pixels, options.maxSide)
    const source = cv.matFromImageData(imageData(picture.canvas))
    const target = new cv.Mat()
    const from = cv.matFromArray(4, 1, cv.CV_32FC2, [
      pixels.tl.x,
      pixels.tl.y,
      pixels.tr.x,
      pixels.tr.y,
      pixels.br.x,
      pixels.br.y,
      pixels.bl.x,
      pixels.bl.y,
    ])
    const to = cv.matFromArray(4, 1, cv.CV_32FC2, [
      0,
      0,
      size.width,
      0,
      size.width,
      size.height,
      0,
      size.height,
    ])
    const transform = cv.getPerspectiveTransform(from, to)
    try {
      cv.warpPerspective(
        source,
        target,
        transform,
        new cv.Size(size.width, size.height),
        cv.INTER_LINEAR,
        cv.BORDER_REPLICATE,
      )
      flat = new ImageData(new Uint8ClampedArray(target.data), size.width, size.height)
    } finally {
      for (const mat of [source, target, from, to, transform]) mat.delete()
    }
  }

  applyFilter(options.filter, flat.data, flat.width, flat.height)

  const quarter = options.rotation === 90 || options.rotation === 270
  const out = new OffscreenCanvas(quarter ? flat.height : flat.width, quarter ? flat.width : flat.height)
  const flatCanvas = new OffscreenCanvas(flat.width, flat.height)
  ;(flatCanvas.getContext('2d') as OffscreenCanvasRenderingContext2D).putImageData(flat, 0, 0)
  const context = out.getContext('2d') as OffscreenCanvasRenderingContext2D
  context.translate(out.width / 2, out.height / 2)
  context.rotate((options.rotation * Math.PI) / 180)
  context.drawImage(flatCanvas, -flat.width / 2, -flat.height / 2)
  const blob = await out.convertToBlob({ type: 'image/jpeg', quality: options.quality ?? 0.85 })
  return { blob, width: out.width, height: out.height }
}

/* ---------------------------------------------------------------------------------------------
 * Saving
 * ------------------------------------------------------------------------------------------- */

export interface ScannedPage {
  jpeg: Blob
  width: number
  height: number
}

/** Puts the pages, in order, into one PDF. Each JPEG is embedded as it is, so it is not compressed twice. */
export async function buildPdf(
  pages: readonly ScannedPage[],
  size: PageSize,
  options: { onProgress?: (fraction: number) => void; signal?: AbortSignal } = {},
): Promise<Uint8Array> {
  if (pages.length === 0) throw new ToolError('Add at least one page first.', 'scan-no-pages')
  const { PDFDocument } = await import('@cantoo/pdf-lib')
  const pdf = await PDFDocument.create()
  pdf.setCreator('kitdino')
  for (const [index, page] of pages.entries()) {
    options.signal?.throwIfAborted()
    const image = await pdf.embedJpg(new Uint8Array(await page.jpeg.arrayBuffer()))
    const place = planPdfPage(page.width, page.height, size)
    const sheet = pdf.addPage([place.pageWidth, place.pageHeight])
    sheet.drawImage(image, { x: place.x, y: place.y, width: place.width, height: place.height })
    options.onProgress?.((index + 1) / pages.length)
  }
  return pdf.save()
}

export { EXPORT_SIDE }
