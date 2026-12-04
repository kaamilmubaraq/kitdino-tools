/**
 * Runs speech to text off the main thread. Use with Comlink:
 *
 *   const api = Comlink.wrap<SpeechToTextWorker>(new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }))
 *   const info = await api.load({ model: 'base' }, Comlink.proxy(onDownload))
 *   const { duration } = await api.prepare(file, Comlink.proxy(onProgress))
 *   const segments = await api.transcribe({ language: 'en' }, Comlink.proxy(onProgress), Comlink.proxy(onLanguage))
 *
 * The callbacks are the last arguments, wrapped with `Comlink.proxy`. The model and the decoded sound stay in the
 * worker, so the sound never crosses to the page. To cancel, terminate the worker.
 */

import { expose, transfer } from 'comlink'
import type { Segment, WhisperLanguage } from './index'
import {
  type Decoded,
  type DownloadProgress,
  decodeAudio,
  detectDevice,
  type LoadOptions,
  loadTranscriber,
  type Transcriber,
  type TranscriberInfo,
} from './web'

let current: Transcriber | undefined
let sound: Decoded | undefined

const api = {
  detectDevice,

  /** Loads (and on first use downloads) a model. Replaces any model loaded before. */
  async load(
    options: Omit<LoadOptions, 'onDownload' | 'signal'> = {},
    onDownload?: (progress: DownloadProgress) => void,
  ): Promise<TranscriberInfo> {
    await current?.dispose()
    current = undefined
    current = await loadTranscriber({ ...options, ...(onDownload && { onDownload }) })
    const { model, device, megabytes } = current
    return { model, device, megabytes }
  },

  /** Decodes a file's sound to 16 kHz mono and keeps it for `transcribe`. Returns its length in seconds. */
  async prepare(file: Blob, onProgress?: (fraction: number) => void): Promise<{ duration: number }> {
    sound = undefined
    sound = await decodeAudio(file, onProgress ? { onProgress } : {})
    return { duration: sound.duration }
  },

  /** Takes sound the page decoded itself (the slower way). The buffer is moved, not copied. */
  prepareSamples(samples: Float32Array, duration: number): { duration: number } {
    sound = { samples: transfer(samples, [samples.buffer]) as Float32Array, duration }
    return { duration }
  },

  /** Transcribes the prepared sound with the loaded model. */
  async transcribe(
    options: { language?: WhisperLanguage | undefined } = {},
    onProgress?: (fraction: number) => void,
    onLanguage?: (language: WhisperLanguage) => void,
  ): Promise<Segment[]> {
    if (!current) throw new Error('Load a model first.')
    if (!sound) throw new Error('Prepare a file first.')
    return current.transcribe(sound, {
      ...(options.language && { language: options.language }),
      ...(onProgress && { onProgress }),
      ...(onLanguage && { onLanguage }),
    })
  },

  async dispose() {
    await current?.dispose()
    current = undefined
    sound = undefined
  },
}

expose(api)

export type SpeechToTextWorker = typeof api
