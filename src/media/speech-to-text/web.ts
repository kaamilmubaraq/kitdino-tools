/**
 * speech-to-text in the browser: decoding any audio or video file to 16 kHz mono (Mediabunny, which uses the
 * browser's own WebCodecs) and Whisper (transformers.js, ONNX Runtime) on the device.
 *
 * Models: Whisper tiny and base, loaded on first use from the Hugging Face CDN and kept by the browser's cache.
 * They are never bundled. See `SPEECH_MODELS` in `./index` for ids, sizes and licences.
 * Runs on WebGPU when the browser has it (base model), on WebAssembly otherwise.
 *
 * `@huggingface/transformers` and `mediabunny` are imported only when work starts, so importing this file costs nothing.
 */

import { ToolError } from '@kitdino/tools/shared/errors'
import type { RunOptions } from '@kitdino/tools/shared/options'
import {
  checkDuration,
  createResampler,
  type Device,
  defaultModelFor,
  isModelKey,
  isWhisperLanguage,
  type ModelKey,
  mixToMono,
  type RawChunk,
  type Segment,
  SPEECH_MODELS,
  toSegments,
  WHISPER_RATE,
  type WhisperLanguage,
  windowCount,
} from './index'

/* ---------------------------------------------------------------------------------------------
 * Device
 * ------------------------------------------------------------------------------------------- */

/** `webgpu` when the browser can use the graphics chip for compute, `wasm` (the processor) otherwise. */
export const detectDevice = async (): Promise<Device> => {
  try {
    const gpu = (globalThis.navigator as { gpu?: { requestAdapter: () => Promise<unknown> } } | undefined)
      ?.gpu
    return gpu && (await gpu.requestAdapter()) ? 'webgpu' : 'wasm'
  } catch {
    return 'wasm'
  }
}

/* ---------------------------------------------------------------------------------------------
 * Decoding
 * ------------------------------------------------------------------------------------------- */

/** Sound ready for Whisper: mono, 16 kHz, numbers from -1 to 1. */
export interface Decoded {
  samples: Float32Array
  /** Seconds. */
  duration: number
}

const unreadable = (cause?: unknown) =>
  new ToolError(
    'We could not read the sound in this file. It may be damaged, or a format browsers cannot open. MP3, WAV, M4A, OGG, FLAC, MP4, MOV, WebM and MKV work.',
    'speech-unreadable',
    cause === undefined ? undefined : { cause },
  )

/**
 * Reads the sound of an audio or video file, mixes it to mono and brings it to 16 kHz, piece by piece, so a long
 * lecture never sits in memory at its original rate. Works in a Web Worker.
 */
export async function decodeAudio(file: Blob, options: RunOptions = {}): Promise<Decoded> {
  const { signal, onProgress } = options
  const mb = await import('mediabunny')
  const input = new mb.Input({ source: new mb.BlobSource(file), formats: mb.ALL_FORMATS })
  try {
    let track: Awaited<ReturnType<typeof input.getPrimaryAudioTrack>>
    try {
      track = await input.getPrimaryAudioTrack()
    } catch (error) {
      throw unreadable(error)
    }
    if (!track) throw new ToolError('This file has no sound to transcribe.', 'speech-empty')
    const duration = await track.computeDuration()
    checkDuration(duration)
    if (!(await track.canDecode())) throw unreadable()

    const sink = new mb.AudioSampleSink(track)
    let samples = new Float32Array(Math.ceil((duration + 1) * WHISPER_RATE))
    let length = 0
    let resampler: ReturnType<typeof createResampler> | undefined

    const append = (piece: Float32Array) => {
      if (length + piece.length > samples.length) {
        const bigger = new Float32Array(Math.ceil((length + piece.length) * 1.25))
        bigger.set(samples.subarray(0, length))
        samples = bigger
      }
      samples.set(piece, length)
      length += piece.length
    }

    for await (const sample of sink.samples()) {
      signal?.throwIfAborted()
      const frames = sample.numberOfFrames
      const planes: Float32Array[] = []
      for (let channel = 0; channel < sample.numberOfChannels; channel++) {
        const plane = new Float32Array(frames)
        sample.copyTo(plane, { planeIndex: channel, format: 'f32-planar' })
        planes.push(plane)
      }
      resampler ??= createResampler(sample.sampleRate, WHISPER_RATE)
      append(resampler.push(mixToMono(planes)))
      onProgress?.(Math.min(1, sample.timestamp / duration))
      sample.close()
    }
    if (resampler) append(resampler.flush())
    if (length === 0) throw new ToolError('This file has no sound to transcribe.', 'speech-empty')
    return { samples: samples.subarray(0, length), duration: length / WHISPER_RATE }
  } finally {
    input.dispose()
  }
}

/**
 * The slower way, for browsers where Mediabunny cannot decode a format: the browser's own `decodeAudioData`,
 * which also resamples. It works on the page only (not in a worker) and holds the whole file in memory.
 */
export async function decodeWithWebAudio(file: Blob): Promise<Decoded> {
  try {
    const context = new OfflineAudioContext(1, 1, WHISPER_RATE)
    const buffer = await context.decodeAudioData(await file.arrayBuffer())
    const planes = Array.from({ length: buffer.numberOfChannels }, (_, channel) =>
      buffer.getChannelData(channel),
    )
    checkDuration(buffer.duration)
    return { samples: mixToMono(planes), duration: buffer.duration }
  } catch (error) {
    if (error instanceof ToolError) throw error
    throw unreadable(error)
  }
}

/* ---------------------------------------------------------------------------------------------
 * Whisper
 * ------------------------------------------------------------------------------------------- */

/** Download progress of the model files. */
export interface DownloadProgress {
  loaded: number
  total: number
  /** 0 to 1. */
  fraction: number
}

export interface LoadOptions {
  model?: ModelKey
  device?: Device
  /** Called as the model downloads. Not called when the browser already has it. */
  onDownload?: (progress: DownloadProgress) => void
  signal?: AbortSignal
}

/** What was actually loaded. */
export interface TranscriberInfo {
  model: ModelKey
  device: Device
  /** Download size of this build in megabytes. */
  megabytes: number
}

export interface TranscribeOptions extends RunOptions {
  /** Whisper's code for the spoken language. Leave out to let the model find it. */
  language?: WhisperLanguage | undefined
  /** Called once, with the language the model heard, when it was left to find it. */
  onLanguage?: (language: WhisperLanguage) => void
}

export interface Transcriber extends TranscriberInfo {
  transcribe: (decoded: Decoded, options?: TranscribeOptions) => Promise<Segment[]>
  dispose: () => Promise<void>
}

interface Recognizer {
  (audio: Float32Array, options: Record<string, unknown>): Promise<{ text?: string; chunks?: RawChunk[] }>
  dispose?: () => Promise<void>
  model?: { generation_config?: { lang_to_id?: Record<string, number> } }
}

const downloadError = (cause: unknown) =>
  new ToolError(
    'We could not download the speech model. Check your connection and try again.',
    'model-download',
    { cause },
  )

/**
 * Loads a model. The first time this downloads it; after that the browser cache serves it.
 * Tries the best build for the device first, then the processor build.
 *
 * Some graphics chips load a model but cannot run it. That fails on the first transcription, and the runtime
 * cannot be used again afterwards, so a caller steps down with `nextFallback` in a fresh worker.
 */
export async function loadTranscriber(options: LoadOptions = {}): Promise<Transcriber> {
  const preferred = options.device ?? (await detectDevice())
  const key = isModelKey(options.model) ? options.model : defaultModelFor(preferred)
  const spec = SPEECH_MODELS[key]
  const { pipeline, env } = await import('@huggingface/transformers')
  env.allowLocalModels = false

  let lastError: unknown
  for (const variant of spec.variants[preferred]) {
    options.signal?.throwIfAborted()
    try {
      const recognizer = (await pipeline('automatic-speech-recognition', spec.repo, {
        device: variant.device,
        dtype: variant.dtype,
        progress_callback: (info: { status: string; loaded?: number; total?: number; progress?: number }) => {
          if (info.status === 'progress_total' && info.total) {
            options.onDownload?.({
              loaded: info.loaded ?? 0,
              total: info.total,
              fraction: (info.progress ?? 0) / 100,
            })
          }
        },
      } as never)) as unknown as Recognizer
      return buildTranscriber(recognizer, {
        model: key,
        device: variant.device,
        megabytes: variant.megabytes,
      })
    } catch (error) {
      lastError = error
    }
  }
  throw downloadError(lastError)
}

function buildTranscriber(recognizer: Recognizer, info: TranscriberInfo): Transcriber {
  return {
    ...info,

    async transcribe(decoded, options = {}) {
      const { signal, onProgress, onLanguage, language } = options
      const windows = windowCount(decoded.duration)
      const languageIds = recognizer.model?.generation_config?.lang_to_id ?? {}
      let finished = 0
      let puts = 0

      // Whisper has no progress hook, but it reports to a streamer once per token and once per 30-second window.
      const streamer = {
        put(tokens: unknown) {
          signal?.throwIfAborted()
          // With no language given, the first token of the first window is the language it heard.
          if (finished === 0 && ++puts === 2 && onLanguage) {
            const id = Number((tokens as bigint[][] | undefined)?.[0]?.[0])
            const token = Object.entries(languageIds).find(([, value]) => value === id)?.[0]
            const code = token?.match(/^<\|(\w+)\|>$/)?.[1]
            if (isWhisperLanguage(code)) onLanguage(code)
          }
        },
        end() {
          signal?.throwIfAborted()
          finished++
          onProgress?.(Math.min(0.99, finished / windows))
        },
      }

      let result: Awaited<ReturnType<Recognizer>>
      try {
        result = await recognizer(decoded.samples, {
          task: 'transcribe',
          ...(language && { language }),
          return_timestamps: true,
          chunk_length_s: 30,
          stride_length_s: 5,
          streamer,
        })
      } catch (error) {
        if (signal?.aborted) throw error
        throw new ToolError(
          'The speech model stopped while working. Try again, or pick the smaller model.',
          'speech-run',
          { cause: error },
        )
      }
      onProgress?.(1)
      const chunks: RawChunk[] = result.chunks ?? [
        { timestamp: [0, decoded.duration], text: result.text ?? '' },
      ]
      return toSegments(chunks, decoded.duration)
    },

    async dispose() {
      await recognizer.dispose?.()
    },
  }
}
