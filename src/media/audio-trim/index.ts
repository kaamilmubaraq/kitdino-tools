/**
 * audio-trim: pure maths for cutting a sound to a start and end with a fade in and a fade out.
 *
 * The fade is a straight-line change in volume over the first and last seconds of the kept part.
 * The browser work is in `web.ts`; the waveform picker lives in the website's UI.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import type { MediaFormatId } from '../shared/formats'
import { resolveRange, type TimeRange } from '../shared/time'

export interface AudioTrimOptions extends RunOptions {
  /** Seconds. Default 0. */
  start?: number
  /** Seconds. Default the end of the file. */
  end?: number
  /** Seconds of fade in at the start of the kept part. Default 0. */
  fadeIn?: number
  /** Seconds of fade out at the end of the kept part. Default 0. */
  fadeOut?: number
  /** Volume in percent, 0 to 300. Default 100. */
  volume?: number
  /** Raise or lower the kept part so its loudest sound reaches about -1 dB. Runs before `volume`. */
  normalize?: boolean
  /** The file type to write. `same` keeps it (MP3 becomes M4A and FLAC becomes WAV when a fade is added). Default `same`. */
  format?: 'same' | Exclude<MediaFormatId, 'mp4' | 'webm' | 'mov' | 'mkv' | 'mp3' | 'flac'>
}

export const resolveAudioRange = (
  options: Pick<AudioTrimOptions, 'start' | 'end'>,
  duration: number,
): TimeRange => resolveRange(options, duration, (message) => new ToolError(message, 'audio-trim-range'))

/** Keeps both fades inside the cut: if together they are longer than the clip, they shrink in the same proportion. */
export const fitFades = (length: number, fadeIn = 0, fadeOut = 0): { fadeIn: number; fadeOut: number } => {
  if (!(fadeIn >= 0) || !(fadeOut >= 0))
    throw new ToolError('Fade times must be 0 or more.', 'audio-trim-fade')
  const total = fadeIn + fadeOut
  if (total <= length || total === 0) return { fadeIn, fadeOut }
  const scale = length / total
  return { fadeIn: fadeIn * scale, fadeOut: fadeOut * scale }
}

/** Volume from 0 to 1 at `time` seconds into a clip of `length` seconds. */
export const fadeGain = (time: number, length: number, fadeIn: number, fadeOut: number): number => {
  let gain = 1
  if (fadeIn > 0 && time < fadeIn) gain = Math.min(gain, Math.max(0, time / fadeIn))
  const untilEnd = length - time
  if (fadeOut > 0 && untilEnd < fadeOut) gain = Math.min(gain, Math.max(0, untilEnd / fadeOut))
  return gain
}

/**
 * Applies the fades to sound in place. `planes` holds one array of samples per channel;
 * `firstTime` is where its first sample sits in the clip, in seconds.
 */
export const applyFades = (
  planes: readonly Float32Array[],
  sampleRate: number,
  firstTime: number,
  length: number,
  fadeIn: number,
  fadeOut: number,
): void => {
  for (const plane of planes) {
    for (let i = 0; i < plane.length; i++) {
      const gain = fadeGain(firstTime + i / sampleRate, length, fadeIn, fadeOut)
      if (gain < 1) plane[i] = (plane[i] ?? 0) * gain
    }
  }
}

export interface AudioTrimResult {
  blob: Blob
  name: string
  format: MediaFormatId
  start: number
  end: number
  bytesBefore: number
  bytesAfter: number
}
