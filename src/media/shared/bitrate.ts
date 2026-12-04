/** Bitrate maths for the video compressor: how many bits per second fit in a file of a given size. */

/** Container overhead and encoder drift we leave room for, as a fraction of the target. */
export const SIZE_SAFETY = 0.06

export const MIN_AUDIO_BITRATE = 32_000
export const DEFAULT_AUDIO_BITRATE = 128_000
/** Below this many bits per pixel per frame, H.264 and VP9 look blocky, so we shrink the picture first. */
export const MIN_BITS_PER_PIXEL = 0.045
/** We never shrink the picture below this on its short side. */
export const MIN_SHORT_SIDE = 144

export interface TargetSizeInput {
  /** The size to stay under, in bytes. */
  targetBytes: number
  /** Length of the clip being kept, in seconds. */
  duration: number
  width: number
  height: number
  frameRate: number
  hasAudio: boolean
}

export interface TargetSizePlan {
  videoBitrate: number
  /** 0 when the clip has no sound. */
  audioBitrate: number
  width: number
  height: number
  /** False when even a tiny picture cannot fit, so the result will be larger than the target. */
  feasible: boolean
}

const even = (value: number) => Math.max(2, Math.round(value / 2) * 2)

/** Scales a size so its longest side is at most `maxSide`, keeping the shape. Sizes are even for video codecs. */
export const fitLongestSide = (width: number, height: number, maxSide: number) => {
  const scale = Math.min(1, maxSide / Math.max(width, height))
  return { width: even(width * scale), height: even(height * scale) }
}

/** Scales a size so its shortest side (the "720" in 720p) is at most `maxShort`. */
export const fitShortestSide = (width: number, height: number, maxShort: number) => {
  const scale = Math.min(1, maxShort / Math.min(width, height))
  return { width: even(width * scale), height: even(height * scale) }
}

/** Bits per second that fit in `targetBytes` for `duration` seconds, after the safety margin. */
export const totalBitrateFor = (targetBytes: number, duration: number): number =>
  Math.floor((targetBytes * (1 - SIZE_SAFETY) * 8) / Math.max(duration, 0.1))

/**
 * Plans video and audio bitrates and a picture size so the result stays under `targetBytes`.
 * Sound takes about a tenth of the budget (32 to 128 kbit/s); the picture shrinks when the rest would look blocky.
 */
export const planTargetSize = (input: TargetSizeInput): TargetSizePlan => {
  const total = totalBitrateFor(input.targetBytes, input.duration)
  const audioBitrate = input.hasAudio
    ? Math.min(DEFAULT_AUDIO_BITRATE, Math.max(MIN_AUDIO_BITRATE, Math.round(total * 0.1)))
    : 0
  const videoBitrate = Math.max(total - audioBitrate, 10_000)

  const frameRate = Math.min(Math.max(input.frameRate, 1), 60)
  const affordable = Math.sqrt(videoBitrate / MIN_BITS_PER_PIXEL / frameRate / (input.width * input.height))
  const smallest = Math.min(1, MIN_SHORT_SIDE / Math.min(input.width, input.height))
  const scale = Math.max(Math.min(1, affordable), smallest)
  const size =
    scale < 1
      ? { width: even(input.width * scale), height: even(input.height * scale) }
      : { width: input.width, height: input.height }

  return {
    videoBitrate,
    audioBitrate,
    ...size,
    feasible: total - audioBitrate >= 10_000 && affordable >= smallest,
  }
}

/** A second try after the first result missed: scale the video bitrate by how far off it was. */
export const correctBitrate = (videoBitrate: number, targetBytes: number, actualBytes: number): number =>
  Math.max(10_000, Math.floor(videoBitrate * (targetBytes / actualBytes) * 0.96))
