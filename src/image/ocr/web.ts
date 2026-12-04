/**
 * ocr in the browser: tesseract.js (Apache-2.0) reads the text. It runs in its own Web Worker, so the page stays
 * smooth. The engine, WebAssembly core and language data are fetched on first use and kept by the browser.
 *
 * `tesseract.js` is imported only when `createOcr` is called, so importing this file costs nothing.
 */

import { decodeImage, renderBitmap } from '@kitdino/tools/image/shared/web'
import { ToolError } from '@kitdino/tools/shared/errors'
import type { RunOptions } from '@kitdino/tools/shared/options'
import {
  checkLanguages,
  cleanOcrText,
  countWords,
  describeStatus,
  type OcrResult,
  planOcrSize,
} from './index'

/** What the reader is doing right now. */
export interface OcrStatus {
  /** In words for people: "Downloading language data". */
  label: string
  /** 0 to 1 within this step. */
  progress: number
}

export interface OcrReader {
  /** Reads one picture. Pictures are read one at a time. */
  read: (image: Blob, options?: RunOptions) => Promise<OcrResult>
  /** Reads one picture and also returns a text-only PDF page (invisible text, same size as the picture). */
  readForPdf: (image: Blob, title?: string) => Promise<OcrResult & { pdf: Uint8Array }>
  terminate: () => Promise<void>
}

export interface CreateOcrOptions {
  languages?: readonly string[]
  /** Steps of loading and reading, for a progress display. */
  onStatus?: (status: OcrStatus) => void
}

/** Starts the reader. The first call downloads the engine and the language data. */
export async function createOcr(options: CreateOcrOptions = {}): Promise<OcrReader> {
  const languages = checkLanguages(options.languages ?? ['eng'])
  const tesseract = await import('tesseract.js')
  const createWorker = tesseract.createWorker ?? tesseract.default?.createWorker

  let worker: Awaited<ReturnType<typeof createWorker>>
  try {
    worker = await createWorker(languages, 1, {
      logger: (message) =>
        options.onStatus?.({ label: describeStatus(message.status), progress: message.progress }),
    })
  } catch (error) {
    throw new ToolError(
      'We could not load the text reader. Check your connection and try again.',
      'ocr-download',
      { cause: error },
    )
  }

  /** Decodes (HEIC too), turns the picture upright and scales it to a size the reader likes. */
  const prepare = async (image: Blob, signal?: AbortSignal): Promise<Blob> => {
    const decoded = await decodeImage(image, signal)
    try {
      const size = planOcrSize(decoded)
      const canvas = await renderBitmap(decoded.bitmap, { size, background: '#ffffff' })
      return await canvas.convertToBlob({ type: 'image/png' })
    } finally {
      decoded.bitmap.close()
    }
  }

  let finished: Promise<void> | undefined

  const fail = (error: unknown) =>
    error instanceof ToolError
      ? error
      : new ToolError('We could not read text from this picture.', 'ocr-failed', { cause: error })

  return {
    async read(image, run = {}) {
      try {
        const { data } = await worker.recognize(await prepare(image, run.signal), {}, { text: true })
        const text = cleanOcrText(data.text)
        return { text, confidence: Math.round(data.confidence), words: countWords(text) }
      } catch (error) {
        throw fail(error)
      }
    },

    async readForPdf(image, title = 'Searchable PDF') {
      try {
        // The caller (pdf-ocr) already drew the page at the right size, so the picture goes in as it is.
        const { data } = await worker.recognize(
          image,
          { pdfTitle: title, pdfTextOnly: true },
          { text: true, pdf: true },
        )
        const text = cleanOcrText(data.text)
        return {
          text,
          confidence: Math.round(data.confidence),
          words: countWords(text),
          pdf: Uint8Array.from(data.pdf ?? []),
        }
      } catch (error) {
        throw fail(error)
      }
    },

    // Safe to call twice (cancel and clean-up can both end up here).
    terminate() {
      finished ??= worker.terminate().then(() => undefined)
      return finished
    },
  }
}

/** Reads one picture with a fresh reader. For several pictures use {@link createOcr} once and reuse it. */
export async function recognizeImage(
  image: Blob,
  options: CreateOcrOptions & RunOptions = {},
): Promise<OcrResult> {
  const reader = await createOcr(options)
  try {
    return await reader.read(image, options.signal ? { signal: options.signal } : {})
  } finally {
    await reader.terminate()
  }
}
