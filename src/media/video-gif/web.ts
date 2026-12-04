/**
 * video-gif in the browser: takes frames from the video with Mediabunny (WebCodecs) and writes the GIF with
 * modern-gif (MIT). Both are imported when work starts.
 */

import { ToolError } from '../../shared/errors'
import { stem } from '../shared/formats'
import { assertWebCodecs } from '../shared/support'
import { openInput, probeMedia } from '../shared/web'
import {
  type FrameResult,
  type FramesOptions,
  frameName,
  type GifOptions,
  type GifResult,
  planFrames,
  planGif,
} from './index'

/** Makes an animated GIF from part of a video. */
export const videoToGif = async (file: File | Blob, options: GifOptions = {}): Promise<GifResult> => {
  assertWebCodecs()
  const { signal, onProgress } = options
  const info = await probeMedia(file)
  if (!info.hasVideo || !info.width || !info.height)
    throw new ToolError('This file has no picture. Choose a video.', 'gif-no-video')
  const plan = planGif(options, { duration: info.duration, width: info.width, height: info.height })

  const { mb, input } = await openInput(file)
  try {
    const track = await input.getPrimaryVideoTrack()
    if (!track || !(await track.canDecode())) {
      throw new ToolError(
        'This browser cannot read the way this video is encoded. Try Chrome or Edge, or another file.',
        'gif-undecodable',
      )
    }
    const { Encoder } = await import('modern-gif')
    const encoder = new Encoder({
      width: plan.width,
      height: plan.height,
      maxColors: options.maxColors ?? 255,
      ...(options.workerUrl && { workerUrl: options.workerUrl }),
    })

    const sink = new mb.CanvasSink(track, {
      width: plan.width,
      height: plan.height,
      fit: 'fill',
      poolSize: 2,
    })
    const context = new OffscreenCanvas(plan.width, plan.height).getContext('2d', {
      willReadFrequently: true,
    })
    if (!context) throw new ToolError('This browser cannot draw video frames.', 'gif-no-canvas')

    let taken = 0
    for await (const wrapped of sink.canvasesAtTimestamps(plan.timestamps)) {
      signal?.throwIfAborted()
      if (wrapped) {
        context.drawImage(wrapped.canvas, 0, 0)
        const pixels = context.getImageData(0, 0, plan.width, plan.height)
        await encoder.encode({ data: pixels.data, delay: plan.delay })
        taken++
      }
      onProgress?.((Math.min(taken, plan.timestamps.length) / plan.timestamps.length) * 0.9)
    }
    if (taken === 0) throw new ToolError('We could not read any frames from this video.', 'gif-no-frames')

    signal?.throwIfAborted()
    const blob = await encoder.flush('blob')
    onProgress?.(1)
    const name = 'name' in file ? file.name : 'video'
    return {
      blob,
      name: `${stem(name)}.gif`,
      width: plan.width,
      height: plan.height,
      frames: taken,
      bytes: blob.size,
    }
  } finally {
    input.dispose()
  }
}

const FRAME_TYPES = {
  png: { mime: 'image/png', extension: 'png' },
  jpeg: { mime: 'image/jpeg', extension: 'jpg' },
  webp: { mime: 'image/webp', extension: 'webp' },
} as const

/** Takes still pictures from a video: one frame, several evenly spaced, or one every few seconds. */
export const videoToFrames = async (
  file: File | Blob,
  options: FramesOptions = {},
): Promise<FrameResult[]> => {
  assertWebCodecs()
  const { signal, onProgress } = options
  const info = await probeMedia(file)
  if (!info.hasVideo || !info.width || !info.height)
    throw new ToolError('This file has no picture. Choose a video.', 'frames-no-video')
  const plan = planFrames(options, { duration: info.duration, width: info.width, height: info.height })
  const type = FRAME_TYPES[options.format ?? 'png']

  const { mb, input } = await openInput(file)
  try {
    const track = await input.getPrimaryVideoTrack()
    if (!track || !(await track.canDecode())) {
      throw new ToolError(
        'This browser cannot read the way this video is encoded. Try Chrome or Edge, or another file.',
        'frames-undecodable',
      )
    }
    const sink = new mb.CanvasSink(track, {
      width: plan.width,
      height: plan.height,
      fit: 'fill',
      poolSize: 2,
    })
    const canvas = new OffscreenCanvas(plan.width, plan.height)
    const context = canvas.getContext('2d')
    if (!context) throw new ToolError('This browser cannot draw video frames.', 'frames-no-canvas')

    const base = stem('name' in file ? file.name : 'video')
    const frames: FrameResult[] = []
    let position = 0
    for await (const wrapped of sink.canvasesAtTimestamps(plan.timestamps)) {
      signal?.throwIfAborted()
      const time = plan.timestamps[position++] ?? 0
      if (wrapped) {
        context.drawImage(wrapped.canvas, 0, 0)
        const blob = await canvas.convertToBlob({ type: type.mime, quality: options.quality ?? 0.92 })
        frames.push({
          blob,
          name: `${frameName(base, frames.length, plan.timestamps.length)}.${type.extension}`,
          time,
        })
      }
      onProgress?.(position / plan.timestamps.length)
    }
    if (frames.length === 0)
      throw new ToolError('We could not read any frames from this video.', 'frames-none')
    return frames
  } finally {
    input.dispose()
  }
}
