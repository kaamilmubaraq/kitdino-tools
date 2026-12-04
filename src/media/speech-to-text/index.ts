/**
 * speech-to-text: the pure parts. Model catalogue, languages, turning Whisper's output into segments, subtitle
 * files (SRT, WebVTT), plain text, and the resampler that brings any sound to the 16 kHz mono Whisper wants.
 *
 * Everything here works on plain arrays and numbers, so it runs (and is tested) without a browser.
 * The browser parts are in `web.ts` (decode, Whisper) and `worker.ts` (the same off the main thread).
 */

import { ToolError } from '@kitdino/tools/shared/errors'

/* ---------------------------------------------------------------------------------------------
 * Models
 * ------------------------------------------------------------------------------------------- */

export type ModelKey = 'tiny' | 'base'
export type Device = 'webgpu' | 'wasm'

/** One way to load a model: which runtime, which weights, how big the download is. */
export interface ModelVariant {
  /** The runtime this build runs on. A small model can use the processor even when the graphics chip is there. */
  device: Device
  /** One precision for every part, or one per part (`encoder_model`, `decoder_model_merged`). */
  dtype: string | Record<string, string>
  /** Download size in megabytes: the encoder plus the decoder `.onnx` files on the Hugging Face CDN. */
  megabytes: number
}

export interface SpeechModel {
  key: ModelKey
  /** Hugging Face repository the weights load from at run time (never bundled). */
  repo: string
  /** Licence of the weights, checked on the model card. Only permissive licences are allowed here. */
  licence: 'MIT' | 'Apache-2.0'
  /** Builds to try, per the device the page found, best first. */
  variants: Record<Device, readonly ModelVariant[]>
}

/**
 * The models we use. Weights must be MIT, Apache-2.0 or BSD. Both are OpenAI Whisper (MIT, per the paper repo)
 * converted to ONNX; the Hugging Face model cards say Apache-2.0 (checked 2026-12-04).
 *
 * - tiny: https://huggingface.co/Xenova/whisper-tiny. 8-bit weights: 10.1 MB encoder + 30.7 MB decoder.
 *   Fast and small, fine for clear speech in English; weaker in other languages and with noise.
 * - base: https://huggingface.co/onnx-community/whisper-base. With WebGPU: encoder 82.5 MB + 4-bit decoder
 *   123.6 MB. Without: 8-bit weights, 23.2 MB + 53.7 MB. Clearly better than tiny in every language.
 */
export const SPEECH_MODELS: Readonly<Record<ModelKey, SpeechModel>> = {
  tiny: {
    key: 'tiny',
    repo: 'Xenova/whisper-tiny',
    licence: 'Apache-2.0',
    variants: {
      webgpu: [{ device: 'wasm', dtype: 'q8', megabytes: 41 }],
      wasm: [{ device: 'wasm', dtype: 'q8', megabytes: 41 }],
    },
  },
  base: {
    key: 'base',
    repo: 'onnx-community/whisper-base',
    licence: 'Apache-2.0',
    variants: {
      webgpu: [
        { device: 'webgpu', dtype: { encoder_model: 'fp32', decoder_model_merged: 'q4' }, megabytes: 206 },
        { device: 'wasm', dtype: 'q8', megabytes: 77 },
      ],
      wasm: [{ device: 'wasm', dtype: 'q8', megabytes: 77 }],
    },
  },
}

export const MODEL_KEYS = Object.keys(SPEECH_MODELS) as ModelKey[]

export const isModelKey = (value: unknown): value is ModelKey =>
  typeof value === 'string' && value in SPEECH_MODELS

/** The model to start with: the better one when the graphics chip can run it, the small one otherwise. */
export const defaultModelFor = (device: Device): ModelKey => (device === 'webgpu' ? 'base' : 'tiny')

/** Size of the first download for a model on a device, in megabytes. */
export const downloadMegabytes = (model: ModelKey, device: Device): number =>
  SPEECH_MODELS[model].variants[device][0]?.megabytes ?? 0

/**
 * What to try when a model loads but cannot run on a device (a graphics chip with too little memory).
 * The processor is the only step down. `undefined` when nothing is left. The runtime cannot be reused after a
 * failed run, so start the next try in a fresh worker.
 */
export const nextFallback = (
  model: ModelKey,
  device: Device,
): { model: ModelKey; device: Device } | undefined =>
  device === 'webgpu' && SPEECH_MODELS[model].variants.webgpu[0]?.device === 'webgpu'
    ? { model, device: 'wasm' }
    : undefined

/* ---------------------------------------------------------------------------------------------
 * Languages
 * ------------------------------------------------------------------------------------------- */

/** The 99 languages Whisper was trained on, as the codes it takes. Names come from `Intl.DisplayNames`. */
export const WHISPER_LANGUAGES = [
  'en',
  'zh',
  'de',
  'es',
  'ru',
  'ko',
  'fr',
  'ja',
  'pt',
  'tr',
  'pl',
  'ca',
  'nl',
  'ar',
  'sv',
  'it',
  'id',
  'hi',
  'fi',
  'vi',
  'he',
  'uk',
  'el',
  'ms',
  'cs',
  'ro',
  'da',
  'hu',
  'ta',
  'no',
  'th',
  'ur',
  'hr',
  'bg',
  'lt',
  'la',
  'mi',
  'ml',
  'cy',
  'sk',
  'te',
  'fa',
  'lv',
  'bn',
  'sr',
  'az',
  'sl',
  'kn',
  'et',
  'mk',
  'br',
  'eu',
  'is',
  'hy',
  'ne',
  'mn',
  'bs',
  'kk',
  'sq',
  'sw',
  'gl',
  'mr',
  'pa',
  'si',
  'km',
  'sn',
  'yo',
  'so',
  'af',
  'oc',
  'ka',
  'be',
  'tg',
  'sd',
  'gu',
  'am',
  'yi',
  'lo',
  'uz',
  'fo',
  'ht',
  'ps',
  'tk',
  'nn',
  'mt',
  'sa',
  'lb',
  'my',
  'bo',
  'tl',
  'mg',
  'as',
  'tt',
  'haw',
  'ln',
  'ha',
  'ba',
  'jw',
  'su',
] as const

export type WhisperLanguage = (typeof WHISPER_LANGUAGES)[number]

export const isWhisperLanguage = (value: unknown): value is WhisperLanguage =>
  typeof value === 'string' && (WHISPER_LANGUAGES as readonly string[]).includes(value)

/** The Whisper language for a browser language tag (`pt-BR` gives `pt`), or `undefined` when it has none. */
export const languageForTag = (tag: string): WhisperLanguage | undefined => {
  const lower = tag.toLowerCase()
  const base = lower.split(/[-_]/)[0] ?? ''
  const code = base === 'nb' ? 'no' : base === 'iw' ? 'he' : base
  return isWhisperLanguage(code) ? code : undefined
}

/* ---------------------------------------------------------------------------------------------
 * Segments
 * ------------------------------------------------------------------------------------------- */

/** One line of speech with the time it starts and ends, in seconds. */
export interface Segment {
  start: number
  end: number
  text: string
}

/** What the Whisper pipeline returns for each piece: a timestamp pair (the end can be missing) and text. */
export interface RawChunk {
  timestamp: readonly [number | null, number | null]
  text: string
}

/** Longest file we accept, in seconds. Longer sound would need more memory than a phone can give. */
export const MAX_SECONDS = 3 * 60 * 60

const collapseSpaces = (text: string): string => text.replace(/\s+/g, ' ').trim()

/**
 * Turns the pipeline's chunks into clean segments: trimmed text, no empty lines, times that never go back,
 * and a missing end taken from the next start (or from the end of the sound). Whisper sometimes repeats the same
 * line again and again over silence; three or more in a row become one.
 */
export const toSegments = (chunks: readonly RawChunk[], duration: number): Segment[] => {
  const kept: Segment[] = []
  let previousEnd = 0
  for (const [index, chunk] of chunks.entries()) {
    const text = collapseSpaces(chunk.text)
    if (!text) continue
    const start = Math.max(previousEnd, chunk.timestamp[0] ?? previousEnd)
    const nextStart = chunks.slice(index + 1).find((later) => later.timestamp[0] != null)?.timestamp[0]
    const rawEnd = chunk.timestamp[1] ?? nextStart ?? duration
    const end = Math.max(start, duration > 0 ? Math.min(rawEnd, duration) : rawEnd)
    kept.push({ start, end, text })
    previousEnd = end
  }
  return dropRepeats(kept)
}

/** Keeps the first line of any run of three or more identical lines. Two in a row can be real speech. */
export const dropRepeats = (segments: readonly Segment[]): Segment[] => {
  const result: Segment[] = []
  let index = 0
  while (index < segments.length) {
    const current = segments[index]
    if (!current) break
    let run = 1
    while (segments[index + run]?.text.toLowerCase() === current.text.toLowerCase()) run++
    if (run >= 3) {
      result.push({ ...current, end: segments[index + run - 1]?.end ?? current.end })
      index += run
    } else {
      result.push(current)
      index++
    }
  }
  return result
}

/** A pause this long (seconds) between two lines starts a new paragraph in the plain text. */
export const PARAGRAPH_GAP = 2.5

/** The plain text: lines joined into paragraphs, a new paragraph after a long pause. */
export const segmentsToText = (segments: readonly Segment[]): string => {
  const paragraphs: string[] = []
  let current: string[] = []
  let previous: Segment | undefined
  for (const segment of segments) {
    if (previous && segment.start - previous.end >= PARAGRAPH_GAP && current.length) {
      paragraphs.push(current.join(' '))
      current = []
    }
    const text = collapseSpaces(segment.text)
    if (text) current.push(text)
    previous = segment
  }
  if (current.length) paragraphs.push(current.join(' '))
  return paragraphs.join('\n\n')
}

/* ---------------------------------------------------------------------------------------------
 * Subtitle files
 * ------------------------------------------------------------------------------------------- */

/** `1:02:03,500` for SRT, `01:02:03.500` for WebVTT. Rounds to the millisecond and carries over correctly. */
export const formatTimestamp = (seconds: number, style: 'srt' | 'vtt'): string => {
  const total = Math.max(0, Math.round((Number.isFinite(seconds) ? seconds : 0) * 1000))
  const ms = total % 1000
  const s = Math.floor(total / 1000) % 60
  const m = Math.floor(total / 60000) % 60
  const h = Math.floor(total / 3600000)
  const two = (n: number) => String(n).padStart(2, '0')
  return `${two(h)}:${two(m)}:${two(s)}${style === 'srt' ? ',' : '.'}${String(ms).padStart(3, '0')}`
}

/** A short clock for the screen: `0:07`, `12:30`, `1:02:03`. */
export const formatClock = (seconds: number): string => {
  const total = Math.max(0, Math.floor(seconds))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = String(total % 60).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

/** Subtitle lines read best short. Breaks at spaces; text with no spaces (Chinese, Japanese) is left alone. */
export const wrapCue = (text: string, maxChars = 42): string => {
  const lines: string[] = []
  let line = ''
  for (const word of collapseSpaces(text).split(' ')) {
    if (line && line.length + 1 + word.length > maxChars) {
      lines.push(line)
      line = word
    } else {
      line = line ? `${line} ${word}` : word
    }
  }
  if (line) lines.push(line)
  return lines.join('\n')
}

const cueSegments = (segments: readonly Segment[]): Segment[] =>
  segments.filter((segment) => collapseSpaces(segment.text))

/** An SRT file: numbered cues, `00:00:01,000 --> 00:00:03,500`, blank line between them. */
export const toSrt = (segments: readonly Segment[]): string => {
  const cues = cueSegments(segments).map(
    (segment, index) =>
      `${index + 1}\n${formatTimestamp(segment.start, 'srt')} --> ${formatTimestamp(Math.max(segment.end, segment.start), 'srt')}\n${wrapCue(segment.text)}`,
  )
  return cues.length ? `${cues.join('\n\n')}\n` : ''
}

const escapeVtt = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** A WebVTT file: the `WEBVTT` header, then cues with a dot before the milliseconds. Text is escaped. */
export const toVtt = (segments: readonly Segment[]): string => {
  const cues = cueSegments(segments).map(
    (segment) =>
      `${formatTimestamp(segment.start, 'vtt')} --> ${formatTimestamp(Math.max(segment.end, segment.start), 'vtt')}\n${escapeVtt(wrapCue(segment.text))}`,
  )
  return `WEBVTT\n\n${cues.join('\n\n')}${cues.length ? '\n' : ''}`
}

export type TranscriptFormat = 'txt' | 'srt' | 'vtt'

/** The name of a transcript file: the source name without its extension, then the new extension. */
export const transcriptName = (source: string, format: TranscriptFormat): string => {
  const base = source.replace(/\.[^./\\]+$/, '').trim() || 'transcript'
  return `${base}.${format}`
}

/* ---------------------------------------------------------------------------------------------
 * Sound: mix down and resample
 * ------------------------------------------------------------------------------------------- */

/** The sample rate Whisper reads. */
export const WHISPER_RATE = 16000

/** Averages the channels of one chunk into one. A single channel is returned as it is. */
export const mixToMono = (planes: readonly Float32Array[]): Float32Array => {
  const first = planes[0]
  if (!first) return new Float32Array(0)
  if (planes.length === 1) return first
  const mono = new Float32Array(first.length)
  for (const plane of planes) {
    for (let i = 0; i < mono.length; i++) mono[i] = (mono[i] ?? 0) + (plane[i] ?? 0)
  }
  const scale = 1 / planes.length
  for (let i = 0; i < mono.length; i++) mono[i] = (mono[i] ?? 0) * scale
  return mono
}

export interface Resampler {
  /** Takes the next piece of sound and returns the output samples it completes. */
  push: (input: Float32Array) => Float32Array
  /** Returns the last, partly filled output sample. Call once, after the last `push`. */
  flush: () => Float32Array
}

/**
 * Brings sound from one sample rate to another by averaging, one output sample at a time, over the stretch of
 * input it covers. That also filters out what a lower rate cannot hold, so speech stays clean. It remembers its
 * place between calls, so long files are processed in pieces without ever holding the whole sound twice.
 */
export const createResampler = (fromRate: number, toRate: number): Resampler => {
  if (!(fromRate > 0) || !(toRate > 0)) {
    throw new ToolError('This sound has no usable sample rate.', 'speech-rate')
  }
  const step = fromRate / toRate
  let sum = 0
  let weight = 0

  const push = (input: Float32Array): Float32Array => {
    if (fromRate === toRate) return input
    const out = new Float32Array(Math.ceil((input.length + weight) / step) + 1)
    let count = 0
    for (let i = 0; i < input.length; i++) {
      const value = input[i] ?? 0
      let left = 1
      // One input sample can finish an output sample and start the next one.
      while (left > 1e-9) {
        const room = step - weight
        if (left < room - 1e-9) {
          sum += value * left
          weight += left
          left = 0
        } else {
          sum += value * room
          out[count++] = sum / step
          sum = 0
          weight = 0
          left -= room
        }
      }
    }
    return out.subarray(0, count)
  }

  const flush = (): Float32Array => {
    if (fromRate === toRate || weight < 1e-9) return new Float32Array(0)
    const last = new Float32Array([sum / weight])
    sum = 0
    weight = 0
    return last
  }

  return { push, flush }
}

/** Mixes down and resamples whole channels in one go. For short sound and for tests. */
export const toWhisperSamples = (planes: readonly Float32Array[], sampleRate: number): Float32Array => {
  const resampler = createResampler(sampleRate, WHISPER_RATE)
  const body = resampler.push(mixToMono(planes))
  const tail = resampler.flush()
  const all = new Float32Array(body.length + tail.length)
  all.set(body)
  all.set(tail, body.length)
  return all
}

/** Checks the length of the sound before the heavy work starts. */
export const checkDuration = (seconds: number): void => {
  if (!(seconds > 0)) {
    throw new ToolError('This file has no sound to transcribe.', 'speech-empty')
  }
  if (seconds > MAX_SECONDS) {
    throw new ToolError(
      'This recording is longer than 3 hours. Split it into shorter parts and transcribe them one by one.',
      'speech-too-long',
    )
  }
}

/** How many 30-second windows (they overlap by 5 seconds each side) Whisper needs for this much sound. */
export const windowCount = (seconds: number): number => {
  const window = 30
  const jump = window - 2 * 5
  return seconds <= window ? 1 : Math.ceil((seconds - window) / jump) + 1
}
