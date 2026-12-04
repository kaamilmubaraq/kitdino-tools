import { searchQuality } from '../../image/shared/quality-search'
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
  /**
   * Aim for a file at most this many bytes (in strong mode): finds the best photo quality that fits.
   * Text and vector art are never touched, so a file with few photos may stay above the target.
   */
  targetBytes?: number
  /** Lay the file out for fast web view: the first page shows before the whole file has downloaded. */
  linearize?: boolean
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
  /** With `targetBytes`: false when the smallest we can make it is still above the target. */
  reachedTarget: boolean
  /** With `targetBytes`: the photo quality that was used, 0 to 1. */
  quality?: number
}

/** One qpdf pass: object streams, best Flate level, no unused objects. Keeps the encryption it finds. */
async function repack(
  bytes: Uint8Array,
  password: string | undefined,
  linearize: boolean,
): Promise<Uint8Array> {
  return runQpdf(bytes, {
    args: (input, output) => [
      ...(password ? [`--password=${password}`] : []),
      ...(linearize ? ['--linearize'] : []),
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

/** Quality range and step of the size search: below 0.2 photos fall apart, and finer steps cost whole extra passes. */
const SEARCH = { min: 0.2, max: 0.9, precision: 0.05 } as const

/** Makes a PDF smaller and reports the size before and after. */
export async function compressPdf(bytes: Uint8Array, options: CompressOptions = {}): Promise<CompressResult> {
  const { password, targetBytes, linearize = false } = options
  // A file already under the target needs no photo shrinking, which would only cost sharpness.
  const alreadySmall = targetBytes !== undefined && bytes.length <= targetBytes
  const mode = targetBytes === undefined ? (options.mode ?? 'lossless') : alreadySmall ? 'lossless' : 'strong'
  throwIfAborted(options.signal)
  let working = bytes
  let imagesRecompressed = 0
  let reachedTarget = true
  let quality: number | undefined

  if (mode === 'strong') {
    const recode = options.recode ?? (await import('./web')).canvasJpegRecoder
    const shrink = (photoQuality: number, share: (fraction: number) => void) =>
      recompressJpegImages(pdfInput(bytes, password), recode, {
        quality: photoQuality,
        ...(options.maxDimension === undefined ? {} : { maxDimension: options.maxDimension }),
        ...(options.signal ? { signal: options.signal } : {}),
        onProgress: share,
      })
    const report = (from: number, to: number) => (fraction: number) =>
      options.onProgress?.(from + (to - from) * fraction)

    if (targetBytes === undefined) {
      const images = await shrink(options.quality ?? 0.6, report(0, 0.8))
      working = images.bytes
      imagesRecompressed = images.recompressed
    } else {
      // Photos are most of the weight, so the size after re-encoding them tracks the final size closely.
      let tries = 0
      const found = await searchQuality(
        async (photoQuality) => {
          const images = await shrink(photoQuality, () => {})
          options.onProgress?.(Math.min(0.8, ++tries / 6))
          return { output: images, size: images.bytes.length }
        },
        { targetBytes, ...SEARCH, ...(options.signal ? { signal: options.signal } : {}) },
      )
      working = found.output.bytes
      imagesRecompressed = found.output.recompressed
      reachedTarget = found.reachedTarget
      quality = found.quality
    }
  }

  throwIfAborted(options.signal)
  const repacked = await repack(working, mode === 'strong' ? undefined : password, linearize)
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
    reachedTarget: targetBytes === undefined ? true : reachedTarget && best.length <= targetBytes,
    ...(quality === undefined ? {} : { quality }),
  }
}
