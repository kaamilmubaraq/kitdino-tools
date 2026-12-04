/**
 * Sound maths shared by the media tools: volume, normalising, speed, and the glue between Mediabunny's
 * `AudioSample` and plain `Float32Array` channels. Everything except the two sample helpers is pure and tested.
 */

import type { AudioSample } from 'mediabunny'
import { ToolError } from '../../shared/errors'

/** One chunk of sound as separate channels (planar), as raw numbers from -1 to 1. */
export interface AudioChunk {
  planes: Float32Array[]
  sampleRate: number
  /** Seconds. */
  timestamp: number
}

/** Copies a sample's channels out as floats. The sample itself is left alone (Mediabunny closes it). */
export const readChunk = (sample: AudioSample): AudioChunk => {
  const frames = sample.numberOfFrames
  const channels = sample.numberOfChannels
  const data = new Float32Array(frames * channels)
  const planes: Float32Array[] = []
  for (let channel = 0; channel < channels; channel++) {
    const plane = data.subarray(channel * frames, (channel + 1) * frames)
    sample.copyTo(plane, { planeIndex: channel, format: 'f32-planar' })
    planes.push(plane)
  }
  return { planes, sampleRate: sample.sampleRate, timestamp: sample.timestamp }
}

/** Builds a sample from channels of equal length. */
export const toSample = (Sample: typeof AudioSample, chunk: AudioChunk): AudioSample => {
  const frames = chunk.planes[0]?.length ?? 0
  const data = new Float32Array(frames * chunk.planes.length)
  for (const [channel, plane] of chunk.planes.entries()) data.set(plane, channel * frames)
  return new Sample({
    data,
    format: 'f32-planar',
    numberOfChannels: chunk.planes.length,
    sampleRate: chunk.sampleRate,
    timestamp: chunk.timestamp,
  })
}

/**
 * Turns a function on plain channels into the `process` callback Mediabunny wants.
 * Return `null` from `change` to drop the chunk.
 */
export const processChunks =
  (Sample: typeof AudioSample, change: (chunk: AudioChunk) => AudioChunk | null) =>
  (sample: AudioSample): AudioSample | null => {
    const changed = change(readChunk(sample))
    return changed && (changed.planes[0]?.length ?? 0) > 0 ? toSample(Sample, changed) : null
  }

// ---------------------------------------------------------------------------------------------
// Volume
// ---------------------------------------------------------------------------------------------

export const MAX_VOLUME_PERCENT = 300
/** Normalising aims here: just under full scale, so lossy encoders do not clip. */
export const NORMALIZE_TARGET_DB = -1
/** Above this level, boosted sound is bent smoothly towards 1 instead of being cut flat. */
const KNEE = 0.8

export const dbToGain = (db: number): number => 10 ** (db / 20)

/** Checks a volume in percent (100 is unchanged) and returns it as a multiplier. */
export const volumeToGain = (percent: number): number => {
  if (!Number.isFinite(percent) || percent < 0 || percent > MAX_VOLUME_PERCENT) {
    throw new ToolError(`Volume must be between 0% and ${MAX_VOLUME_PERCENT}%.`, 'audio-volume')
  }
  return percent / 100
}

/** The loudest sample in any channel, as a number from 0 up. */
export const peakOf = (planes: readonly Float32Array[]): number => {
  let peak = 0
  for (const plane of planes) {
    for (let i = 0; i < plane.length; i++) {
      const value = Math.abs(plane[i] ?? 0)
      if (value > peak) peak = value
    }
  }
  return peak
}

/** The multiplier that brings a sound with this `peak` to the target level. Silence gets 1 (nothing to scale). */
export const normalizeGain = (peak: number, targetDb = NORMALIZE_TARGET_DB): number =>
  peak > 1e-6 ? dbToGain(targetDb) / peak : 1

/** One sample after gain. Loud values bend smoothly into the range instead of being clipped flat. */
export const softLimit = (value: number): number => {
  const size = Math.abs(value)
  if (size <= KNEE) return value
  const bent = KNEE + (1 - KNEE) * Math.tanh((size - KNEE) / (1 - KNEE))
  return value < 0 ? -bent : bent
}

/** Multiplies every sample by `gain`, in place. Values that would pass full scale are softly limited. */
export const applyGain = (planes: readonly Float32Array[], gain: number): void => {
  if (gain === 1) return
  for (const plane of planes) {
    for (let i = 0; i < plane.length; i++) plane[i] = softLimit((plane[i] ?? 0) * gain)
  }
}

// ---------------------------------------------------------------------------------------------
// Speed
// ---------------------------------------------------------------------------------------------

export const MIN_SPEED = 0.5
export const MAX_SPEED = 4

export const assertSpeed = (speed: number): void => {
  if (!(speed >= MIN_SPEED && speed <= MAX_SPEED)) {
    throw new ToolError(`Speed must be between ${MIN_SPEED}x and ${MAX_SPEED}x.`, 'media-speed')
  }
}

/**
 * Plays a chunk `speed` times faster by picking samples with linear interpolation, so the sample rate stays
 * the same and the pitch follows the speed. Output frames are numbered from the start of the whole sound
 * (`startFrame` is where the input chunk begins), so chunks that follow each other join with no gap or overlap.
 */
export const changeSpeed = (
  plane: Float32Array,
  speed: number,
  startFrame: number,
): { plane: Float32Array; startFrame: number } => {
  const first = Math.ceil(startFrame / speed)
  const end = Math.ceil((startFrame + plane.length) / speed)
  const out = new Float32Array(Math.max(0, end - first))
  const last = plane.length - 1
  for (let i = 0; i < out.length; i++) {
    const position = (first + i) * speed - startFrame
    const left = Math.min(Math.max(Math.floor(position), 0), last)
    const right = Math.min(left + 1, last)
    const mix = position - left
    out[i] = (plane[left] ?? 0) * (1 - mix) + (plane[right] ?? 0) * mix
  }
  return { plane: out, startFrame: first }
}

/** A chunk played `speed` times faster; its timestamp moves with it. */
export const speedUpChunk = (chunk: AudioChunk, speed: number): AudioChunk => {
  const startFrame = Math.round(chunk.timestamp * chunk.sampleRate)
  const results = chunk.planes.map((plane) => changeSpeed(plane, speed, startFrame))
  const first = results[0]?.startFrame ?? startFrame
  return {
    planes: results.map((result) => result.plane),
    sampleRate: chunk.sampleRate,
    timestamp: first / chunk.sampleRate,
  }
}
