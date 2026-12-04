import { type RunOptions, throwIfAborted } from '../../shared/options'
import { pdfInput } from '../shared/load'
import { runQpdf } from '../shared/qpdf'
import { type JpegRecoder, recompressJpegImages } from './images'

export type { JpegRecoder, JpegRequest, RecodedJpeg } from './images'

export interface CompressOptions extends RunOptions {
  /**
   * `lossless` repacks the file's internal structure and changes nothing you can see.
   * `strong` also re-encodes embedded JPEG photos at lower quality and size.
   */
  mode?: 'lossless' | 'strong'
  /** Strong mode: JPEG quality from 0.1 to 1. Default 0.6. */
  quality?: number
  /** Strong mode: longest side of a photo in pixels. Default 1600. */
  maxDimension?: number
  /**
   * Strong mode: how to re-encode a JPEG. Default: the browser canvas in `./web`.
   * Pass your own to run without a browser (tests do).
   */
  recode?: JpegRecoder
  /** Password that opens the file, if it has one. */
  password?: string
}

export interface CompressResult {
  /** The smaller of the original and the compressed file, so it is never bigger than the input. */
  bytes: Uint8Array
  before: number
  after: number
  /** Bytes saved: `before - after`. */
  saved: number
  /** False when compression could not make the file any smaller. */
  smaller: boolean
  /** Strong mode: how many photos were re-encoded. */
  imagesRecompressed: number
}

/** One qpdf pass: object streams, best Flate level, no unused objects. Keeps the encryption it finds. */
async function repack(bytes: Uint8Array, password: string | undefined): Promise<Uint8Array> {
  return runQpdf(bytes, {
    args: (input, output) => [
      ...(password ? [`--password=${password}`] : []),
      '--object-streams=generate',
      '--compress-streams=y',
      '--recompress-flate',
      '--compression-level=9',
      input,
      output,
    ],
    passwordGiven: !!password,
  })
}

/** Makes a PDF smaller and reports the size before and after. */
export async function compressPdf(bytes: Uint8Array, options: CompressOptions = {}): Promise<CompressResult> {
  const { mode = 'lossless', password } = options
  throwIfAborted(options.signal)
  let working = bytes
  let imagesRecompressed = 0
  let progressShare = 1

  if (mode === 'strong') {
    const recode = options.recode ?? (await import('./web')).canvasJpegRecoder
    progressShare = 0.8
    const images = await recompressJpegImages(pdfInput(bytes, password), recode, {
      ...(options.quality === undefined ? {} : { quality: options.quality }),
      ...(options.maxDimension === undefined ? {} : { maxDimension: options.maxDimension }),
      ...(options.signal ? { signal: options.signal } : {}),
      ...(options.onProgress
        ? { onProgress: (fraction: number) => options.onProgress?.(fraction * progressShare) }
        : {}),
    })
    working = images.bytes
    imagesRecompressed = images.recompressed
  }

  throwIfAborted(options.signal)
  const repacked = await repack(working, mode === 'strong' ? undefined : password)
  options.onProgress?.(1)
  const smaller = repacked.length < bytes.length
  const best = smaller ? repacked : bytes
  return {
    bytes: best,
    before: bytes.length,
    after: best.length,
    saved: bytes.length - best.length,
    smaller,
    imagesRecompressed: smaller ? imagesRecompressed : 0,
  }
}
