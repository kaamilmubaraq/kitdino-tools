/**
 * video-gif: pure planning for turning a clip into an animated GIF: which frames to take, how big, how long each shows.
 *
 * GIF stores time in hundredths of a second, so frame delays are multiples of 10 ms and the real frame rate is
 * `1000 / delay`. We plan with that rate so the GIF plays at the speed of the video.
 * The browser work is in `web.ts`.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import { resolveRange } from '../shared/time'

export const GIF_FPS_CHOICES = [5, 8, 10, 12, 15, 20] as const
export const GIF_WIDTH_CHOICES = [240, 320, 480, 640, 800] as const
/** Longest clip we allow; GIFs this long are already very big. */
export const GIF_MAX_SECONDS = 30
/** All frames wait in memory as raw pixels until the GIF is written, so we cap the total (about 160 MB). */
export const GIF_MAX_PIXELS = 40_000_000

export interface GifOptions extends RunOptions {
  /** Seconds into the video. Default 0. */
  start?: number
  /** Seconds. Default `start` + 6, or the end of the video. */
  end?: number
  /** Frames per second, 1 to 30. Default 10. */
  fps?: number
  /** Width in pixels; the height follows. Never larger than the video. Default 480. */
  width?: number
  /** Fewer colours make a smaller file. 2 to 255, default 255. */
  maxColors?: number
  /** URL of `modern-gif/worker`, so colour work runs off the main thread. */
  workerUrl?: string
}

export interface GifPlan {
  /** Seconds in the video to grab a frame at. */
  timestamps: number[]
  width: number
  height: number
  /** How long each frame shows, in milliseconds. */
  delay: number
  /** The frame rate the GIF really plays at. */
  fps: number
  start: number
  end: number
}

/** GIF delay for a frame rate: whole hundredths of a second, at least 20 ms (browsers slow faster GIFs down). */
export const gifDelayMs = (fps: number): number => Math.max(20, Math.round(1000 / fps / 10) * 10)

const fail = (message: string, code: string) => new ToolError(message, code)

/** Works out the frames to take. Throws when the GIF would be too long or too big. */
export const planGif = (
  options: Pick<GifOptions, 'start' | 'end' | 'fps' | 'width'>,
  video: { duration: number; width: number; height: number },
): GifPlan => {
  const fps = options.fps ?? 10
  if (!(fps >= 1 && fps <= 30)) throw fail('Frames per second must be between 1 and 30.', 'gif-fps')
  const width = Math.min(Math.floor(options.width ?? 480), video.width)
  if (!(width >= 16)) throw fail('The GIF must be at least 16 pixels wide.', 'gif-width')

  const start = options.start ?? 0
  const wanted = options.end ?? Math.min(start + 6, video.duration)
  const range = resolveRange(
    { start, end: wanted },
    video.duration,
    (message) => fail(message, 'gif-range'),
    0.2,
  )
  if (range.end - range.start > GIF_MAX_SECONDS) {
    throw fail(`GIFs get huge fast. Pick a clip of ${GIF_MAX_SECONDS} seconds or less.`, 'gif-too-long')
  }

  const height = Math.max(2, Math.round((width * video.height) / video.width))
  const delay = gifDelayMs(fps)
  const step = delay / 1000
  const count = Math.max(1, Math.floor((range.end - range.start) / step))
  if (count * width * height > GIF_MAX_PIXELS) {
    throw fail(
      'This GIF would be too big for your browser to build. Make the clip shorter, the width smaller, or the frame rate lower.',
      'gif-too-big',
    )
  }
  const timestamps = Array.from({ length: count }, (_, index) =>
    Math.min(range.start + index * step, video.duration - 0.001),
  )
  return { timestamps, width, height, delay, fps: 1000 / delay, start: range.start, end: range.end }
}

export interface GifResult {
  blob: Blob
  name: string
  width: number
  height: number
  frames: number
  bytes: number
}

// ---------------------------------------------------------------------------------------------
// Video frames as pictures
// ---------------------------------------------------------------------------------------------

export const FRAME_FORMATS = ['png', 'jpeg', 'webp'] as const
export type FrameFormat = (typeof FRAME_FORMATS)[number]

/** Most pictures in one go. Each is saved straight away, so this limits the ZIP, not memory. */
export const FRAMES_MAX = 200

export interface FramesOptions extends RunOptions {
  /** Seconds into the video. Default 0. */
  start?: number
  /** Seconds. Default the end of the video. */
  end?: number
  /** How many pictures, spread evenly from `start` to `end`. 1 takes the picture at `start`. Default 1. */
  count?: number
  /** A picture every this many seconds instead of `count`. */
  everySeconds?: number
  /** Default `png`. */
  format?: FrameFormat
  /** JPG and WebP quality from 0 to 1. Default 0.92. */
  quality?: number
  /** Width in pixels; the height follows. Never larger than the video. Default: the video's own size. */
  width?: number
}

export interface FramesPlan {
  /** Seconds in the video to take a picture at. */
  timestamps: number[]
  width: number
  height: number
}

/** Works out which moments to take pictures at. Throws when the choice makes no sense or is too big. */
export const planFrames = (
  options: Pick<FramesOptions, 'start' | 'end' | 'count' | 'everySeconds' | 'width'>,
  video: { duration: number; width: number; height: number },
): FramesPlan => {
  const range = resolveRange(
    { start: options.start ?? 0, end: options.end ?? video.duration },
    video.duration,
    (message) => fail(message, 'frames-range'),
    0.01,
  )
  const width = Math.min(Math.floor(options.width ?? video.width), video.width)
  if (!(width >= 16)) throw fail('The pictures must be at least 16 pixels wide.', 'frames-width')
  const height = Math.max(2, Math.round((width * video.height) / video.width))

  const lastMoment = video.duration - 0.001
  let moments: number[]
  if (options.everySeconds !== undefined) {
    if (!(options.everySeconds >= 0.1)) throw fail('Take a picture at most every 0.1 seconds.', 'frames-step')
    const total = Math.floor((range.end - range.start) / options.everySeconds) + 1
    if (total > FRAMES_MAX) throw tooMany()
    moments = Array.from({ length: total }, (_, index) => range.start + index * (options.everySeconds ?? 1))
  } else {
    const count = Math.floor(options.count ?? 1)
    if (!(count >= 1)) throw fail('Ask for at least one picture.', 'frames-count')
    if (count > FRAMES_MAX) throw tooMany()
    moments = Array.from({ length: count }, (_, index) =>
      count === 1 ? range.start : range.start + (index * (range.end - range.start)) / (count - 1),
    )
  }
  return { timestamps: moments.map((moment) => Math.min(moment, lastMoment)), width, height }
}

const tooMany = () =>
  fail(
    `That would be more than ${FRAMES_MAX} pictures. Choose fewer, or a longer gap between them.`,
    'frames-too-many',
  )

export interface FrameResult {
  blob: Blob
  /** For example `holiday-frame-007.png`. */
  name: string
  /** Where in the video the picture was taken, in seconds. */
  time: number
}

/** `holiday` and 7 of 120 give `holiday-frame-007`. */
export const frameName = (base: string, index: number, total: number): string =>
  `${base}-frame-${String(index + 1).padStart(Math.max(3, String(total).length), '0')}`

/** Bundles pictures into one ZIP. Pictures are already compressed, so they are stored as they are. */
export const zipFrames = async (frames: readonly FrameResult[]): Promise<Uint8Array> => {
  const { zipSync } = await import('fflate')
  const files: Record<string, Uint8Array> = {}
  for (const frame of frames) files[frame.name] = new Uint8Array(await frame.blob.arrayBuffer())
  return zipSync(files, { level: 0 })
}
