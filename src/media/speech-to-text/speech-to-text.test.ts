import { ToolError } from '@kitdino/tools/shared/errors'
import {
  checkDuration,
  createResampler,
  defaultModelFor,
  downloadMegabytes,
  dropRepeats,
  formatClock,
  formatTimestamp,
  isModelKey,
  isWhisperLanguage,
  languageForTag,
  MAX_SECONDS,
  MODEL_KEYS,
  mixToMono,
  nextFallback,
  type Segment,
  SPEECH_MODELS,
  segmentsToText,
  toSegments,
  toSrt,
  toVtt,
  toWhisperSamples,
  transcriptName,
  WHISPER_LANGUAGES,
  windowCount,
  wrapCue,
} from './index'

const seg = (start: number, end: number, text: string): Segment => ({ start, end, text })

describe('model catalogue', () => {
  it('allows only commercial-safe licences and has real sizes', () => {
    for (const key of MODEL_KEYS) {
      expect(['MIT', 'Apache-2.0']).toContain(SPEECH_MODELS[key].licence)
      for (const device of ['webgpu', 'wasm'] as const) {
        expect(downloadMegabytes(key, device)).toBeGreaterThan(0)
      }
    }
  })

  it('never lists a model with a non-commercial licence or an unrelated repo', () => {
    const repos = MODEL_KEYS.map((key) => SPEECH_MODELS[key].repo)
    expect(repos.every((repo) => /whisper-(tiny|base)$/.test(repo))).toBe(true)
  })

  it('starts with the small model without WebGPU and the better one with it', () => {
    expect(defaultModelFor('wasm')).toBe('tiny')
    expect(defaultModelFor('webgpu')).toBe('base')
  })

  it('steps down from WebGPU to the processor only when WebGPU was really used', () => {
    expect(nextFallback('base', 'webgpu')).toEqual({ model: 'base', device: 'wasm' })
    expect(nextFallback('tiny', 'webgpu')).toBeUndefined()
    expect(nextFallback('base', 'wasm')).toBeUndefined()
  })

  it('checks model keys', () => {
    expect(isModelKey('tiny')).toBe(true)
    expect(isModelKey('large')).toBe(false)
    expect(isModelKey(undefined)).toBe(false)
  })
})

describe('languages', () => {
  it('lists 99 unique codes', () => {
    expect(WHISPER_LANGUAGES).toHaveLength(99)
    expect(new Set(WHISPER_LANGUAGES).size).toBe(99)
  })

  it('maps browser tags to Whisper codes', () => {
    expect(languageForTag('pt-BR')).toBe('pt')
    expect(languageForTag('ja')).toBe('ja')
    expect(languageForTag('nb-NO')).toBe('no')
    expect(languageForTag('zh_TW')).toBe('zh')
  })

  it('returns nothing for a tag Whisper does not know', () => {
    expect(languageForTag('xx')).toBeUndefined()
    expect(languageForTag('')).toBeUndefined()
    expect(isWhisperLanguage('english')).toBe(false)
  })
})

describe('toSegments', () => {
  it('trims text, drops empty lines and keeps times in order', () => {
    const result = toSegments(
      [
        { timestamp: [0, 2], text: '  Hello   world ' },
        { timestamp: [2, 3], text: '   ' },
        { timestamp: [1.5, 4], text: 'Second.' },
      ],
      10,
    )
    expect(result).toEqual([seg(0, 2, 'Hello world'), seg(2, 4, 'Second.')])
  })

  it('fills a missing end from the next start, or from the end of the sound', () => {
    const result = toSegments(
      [
        { timestamp: [0, null], text: 'A' },
        { timestamp: [5, null], text: 'B' },
      ],
      9,
    )
    expect(result).toEqual([seg(0, 5, 'A'), seg(5, 9, 'B')])
  })

  it('never ends past the sound and never ends before it starts', () => {
    const result = toSegments([{ timestamp: [8, 30], text: 'Late' }], 10)
    expect(result).toEqual([seg(8, 10, 'Late')])
    expect(toSegments([{ timestamp: [12, 11], text: 'Odd' }], 10)[0]?.end).toBeGreaterThanOrEqual(12)
  })

  it('returns nothing for no chunks', () => {
    expect(toSegments([], 10)).toEqual([])
  })
})

describe('dropRepeats', () => {
  it('collapses three or more identical lines into one that spans them', () => {
    const result = dropRepeats([seg(0, 1, 'Thank you.'), seg(1, 2, 'thank you.'), seg(2, 3, 'Thank you.')])
    expect(result).toEqual([seg(0, 3, 'Thank you.')])
  })

  it('keeps a pair of identical lines', () => {
    const pair = [seg(0, 1, 'No.'), seg(1, 2, 'No.')]
    expect(dropRepeats(pair)).toEqual(pair)
  })
})

describe('segmentsToText', () => {
  it('joins lines and starts a paragraph after a long pause', () => {
    const text = segmentsToText([seg(0, 2, 'One.'), seg(2.2, 4, 'Two.'), seg(9, 10, 'Three.')])
    expect(text).toBe('One. Two.\n\nThree.')
  })

  it('is empty for no segments', () => {
    expect(segmentsToText([])).toBe('')
  })
})

describe('timestamps', () => {
  it('formats SRT with a comma and VTT with a dot', () => {
    expect(formatTimestamp(3723.5, 'srt')).toBe('01:02:03,500')
    expect(formatTimestamp(3723.5, 'vtt')).toBe('01:02:03.500')
    expect(formatTimestamp(0, 'srt')).toBe('00:00:00,000')
  })

  it('carries rounding into the next second', () => {
    expect(formatTimestamp(1.9996, 'srt')).toBe('00:00:02,000')
    expect(formatTimestamp(59.9999, 'vtt')).toBe('00:01:00.000')
  })

  it('handles hours past 99 and bad numbers', () => {
    expect(formatTimestamp(100 * 3600, 'srt')).toBe('100:00:00,000')
    expect(formatTimestamp(Number.NaN, 'srt')).toBe('00:00:00,000')
    expect(formatTimestamp(-5, 'srt')).toBe('00:00:00,000')
  })

  it('formats a short clock', () => {
    expect(formatClock(7)).toBe('0:07')
    expect(formatClock(750)).toBe('12:30')
    expect(formatClock(3723)).toBe('1:02:03')
  })
})

describe('subtitle files', () => {
  const segments = [seg(0, 1.5, 'Hello there.'), seg(1.5, 3.25, 'Second line & <more>.')]

  it('writes SRT with numbered cues', () => {
    expect(toSrt(segments)).toBe(
      '1\n00:00:00,000 --> 00:00:01,500\nHello there.\n\n2\n00:00:01,500 --> 00:00:03,250\nSecond line & <more>.\n',
    )
  })

  it('writes WebVTT with a header and escaped text', () => {
    expect(toVtt(segments)).toBe(
      'WEBVTT\n\n00:00:00.000 --> 00:00:01.500\nHello there.\n\n00:00:01.500 --> 00:00:03.250\nSecond line &amp; &lt;more&gt;.\n',
    )
  })

  it('skips empty cues and numbers the rest from 1', () => {
    expect(toSrt([seg(0, 1, '  '), seg(1, 2, 'Kept')])).toBe('1\n00:00:01,000 --> 00:00:02,000\nKept\n')
  })

  it('writes a valid empty file for no segments', () => {
    expect(toSrt([])).toBe('')
    expect(toVtt([])).toBe('WEBVTT\n\n')
  })

  it('wraps long cues at spaces and leaves unspaced text alone', () => {
    const long = 'word '.repeat(20).trim()
    for (const line of wrapCue(long).split('\n')) expect(line.length).toBeLessThanOrEqual(42)
    expect(wrapCue('これは長い日本語の文章です'.repeat(5))).not.toContain('\n')
  })
})

describe('transcriptName', () => {
  it('swaps the extension', () => {
    expect(transcriptName('lecture 1.mp4', 'srt')).toBe('lecture 1.srt')
    expect(transcriptName('notes.final.m4a', 'txt')).toBe('notes.final.txt')
  })

  it('has a fallback name', () => {
    expect(transcriptName('', 'vtt')).toBe('transcript.vtt')
    expect(transcriptName('.mp3', 'vtt')).toBe('transcript.vtt')
  })
})

describe('sound', () => {
  it('mixes channels to one by averaging', () => {
    const mono = mixToMono([new Float32Array([1, 0, -1]), new Float32Array([0, 1, -1])])
    expect(Array.from(mono)).toEqual([0.5, 0.5, -1])
    expect(mixToMono([])).toHaveLength(0)
  })

  it('resamples 48 kHz to 16 kHz keeping a steady level and the right length', () => {
    const out = toWhisperSamples([new Float32Array(48000).fill(0.5)], 48000)
    expect(out.length).toBe(16000)
    for (const value of out) expect(value).toBeCloseTo(0.5, 5)
  })

  it('resamples in pieces exactly as in one piece', () => {
    const input = Float32Array.from({ length: 44100 }, (_, i) => Math.sin(i / 20))
    const whole = toWhisperSamples([input], 44100)
    const resampler = createResampler(44100, 16000)
    const parts = [resampler.push(input.subarray(0, 1000)), resampler.push(input.subarray(1000, 30001))]
    parts.push(resampler.push(input.subarray(30001)), resampler.flush())
    const joined = Float32Array.from(parts.flatMap((part) => Array.from(part)))
    expect(joined.length).toBe(whole.length)
    for (const [i, value] of joined.entries()) expect(value).toBeCloseTo(whole[i] ?? Number.NaN, 4)
  })

  it('passes 16 kHz sound through and upsamples low rates', () => {
    const same = new Float32Array([0.1, 0.2])
    expect(createResampler(16000, 16000).push(same)).toBe(same)
    expect(toWhisperSamples([new Float32Array(8000).fill(1)], 8000)).toHaveLength(16000)
  })

  it('rejects a sample rate of zero', () => {
    expect(() => createResampler(0, 16000)).toThrow(ToolError)
  })

  it('checks the length of the sound', () => {
    expect(() => checkDuration(0)).toThrow(/no sound/)
    expect(() => checkDuration(MAX_SECONDS + 1)).toThrow(/3 hours/)
    expect(() => checkDuration(60)).not.toThrow()
  })

  it('counts 30-second windows that overlap', () => {
    expect(windowCount(10)).toBe(1)
    expect(windowCount(30)).toBe(1)
    expect(windowCount(50)).toBe(2)
    expect(windowCount(3600)).toBe(Math.ceil(3570 / 20) + 1)
  })
})
