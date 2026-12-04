/** media-compress in the browser. Needs WebCodecs; see `shared/web.ts`. */

import { ToolError } from '../../shared/errors'
import { planFrameRate } from '../media-convert'
import { correctBitrate, fitShortestSide, planTargetSize } from '../shared/bitrate'
import { outputName } from '../shared/formats'
import { probeMedia, runConversion, type VideoSettings } from '../shared/web'
import { COMPRESS_PRESETS, type CompressOptions, type CompressResult, resolveCompressOptions } from './index'

const FALLBACK_FRAME_RATE = 30

/** Shrinks one video to a quality preset, or to stay under a file size. Returns the original if it cannot get smaller. */
export const compressVideo = async (
  file: File | Blob,
  input: CompressOptions = {},
): Promise<CompressResult> => {
  const options = resolveCompressOptions(input)
  const { signal, onProgress } = input
  const info = await probeMedia(file)
  if (!info.hasVideo || !info.width || !info.height) {
    throw new ToolError('This file has no picture to compress. Use a video file.', 'compress-no-video')
  }
  const name = 'name' in file ? file.name : 'video'
  const format = options.format
  const original = (): CompressResult => ({
    blob: file,
    name,
    format,
    width: info.width,
    height: info.height,
    bytesBefore: file.size,
    bytesAfter: file.size,
    keptOriginal: true,
    reachedTarget: true,
  })
  // Already under the size the person asked for: nothing to do, and encoding again would only lower the quality.
  if (options.mode === 'target-size' && file.size <= (options.targetBytes as number)) return original()

  const frameRate = planFrameRate(info.frameRate, options.maxFrameRate)
  const run = (
    video: VideoSettings,
    audio: { quality?: 'medium' | 'low'; bitrate?: number },
    from: number,
    to: number,
  ) =>
    runConversion({
      file,
      format,
      video: { ...video, forceTranscode: true, ...(frameRate && { frameRate }) },
      audio: info.hasAudio ? audio : {},
      ...(signal && { signal }),
      ...(onProgress && { onProgress: (fraction: number) => onProgress(from + (to - from) * fraction) }),
    })

  let blob: Blob
  let size: { width: number; height: number } = { width: info.width, height: info.height }
  let reachedTarget = true

  if (options.mode === 'target-size') {
    const targetBytes = options.targetBytes as number
    const plan = planTargetSize({
      targetBytes,
      duration: info.duration,
      width: info.width,
      height: info.height,
      frameRate: frameRate ?? info.frameRate ?? FALLBACK_FRAME_RATE,
      hasAudio: info.hasAudio,
    })
    size = { width: plan.width, height: plan.height }
    const settings = (videoBitrate: number): VideoSettings => ({
      bitrate: videoBitrate,
      constantBitrate: true,
      ...size,
    })
    const audio = plan.audioBitrate > 0 ? { bitrate: plan.audioBitrate } : {}

    blob = await run(settings(plan.videoBitrate), audio, 0, 0.5)
    if (blob.size > targetBytes) {
      // Encoders drift from the bitrate they are given. Try once more, aimed a little lower.
      blob = await run(settings(correctBitrate(plan.videoBitrate, targetBytes, blob.size)), audio, 0.5, 1)
    }
    reachedTarget = blob.size <= targetBytes
  } else {
    const preset = COMPRESS_PRESETS[options.preset]
    if (preset.maxShortSide > 0 && Math.min(info.width, info.height) > preset.maxShortSide) {
      size = fitShortestSide(info.width, info.height, preset.maxShortSide)
    }
    const same = size.width === info.width && size.height === info.height
    blob = await run({ quality: preset.quality, ...(!same && size) }, { quality: preset.audio }, 0, 1)
  }

  if (options.mode === 'quality' && blob.size >= file.size) return original()
  return {
    blob,
    name: outputName(name, format, 'compressed'),
    format,
    width: size.width,
    height: size.height,
    bytesBefore: file.size,
    bytesAfter: blob.size,
    keptOriginal: false,
    reachedTarget,
  }
}
