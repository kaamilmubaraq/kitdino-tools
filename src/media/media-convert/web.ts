/** media-convert in the browser. Needs WebCodecs; see `shared/web.ts`. */

import { applyGain, normalizeGain, processChunks, speedUpChunk } from '../shared/audio'
import { outputName } from '../shared/formats'
import {
  type AudioSettings,
  probeMedia,
  runConversion,
  scanAudioPeak,
  type VideoSettings,
} from '../shared/web'
import {
  CONVERT_QUALITY,
  type ConvertOptions,
  type ConvertResult,
  changesSound,
  planFrameRate,
  planVideo,
  type ResolvedConvertOptions,
  resolveConvertOptions,
  resultSuffix,
} from './index'

/** What happens to the picture: turn, flip, crop, shrink, fewer frames, speed. Probes the file only when needed. */
const pictureSettings = async (file: Blob, options: ResolvedConvertOptions): Promise<VideoSettings> => {
  const settings: VideoSettings = { quality: CONVERT_QUALITY[options.quality] }
  const needsInfo =
    options.rotate || options.flip || options.crop || options.maxShortSide > 0 || options.maxFrameRate > 0
  if (needsInfo) {
    const info = await probeMedia(file)
    if (info.width && info.height) {
      const plan = planVideo(info.width, info.height, options)
      if (plan.rotate) settings.rotate = plan.rotate
      if (plan.flip) settings.flip = true
      if (plan.crop) settings.crop = plan.crop
      if (plan.size) Object.assign(settings, plan.size)
    }
    const frameRate = planFrameRate(info.frameRate, options.maxFrameRate)
    if (frameRate) settings.frameRate = frameRate
  }
  if (options.speed !== 1) {
    const { VideoSample } = await import('mediabunny')
    const { speed } = options
    // New timestamps are all it takes: the same frames play sooner or later.
    settings.process = (sample) =>
      new VideoSample(sample.toVideoFrame(), {
        timestamp: sample.timestamp / speed,
        duration: sample.duration / speed,
      })
  }
  return settings
}

/** What happens to the sound: quality, mono, speed, and volume (with normalising, which reads the file once first). */
const soundSettings = async (
  file: Blob,
  options: ResolvedConvertOptions,
  signal: AbortSignal | undefined,
): Promise<AudioSettings> => {
  if (options.removeAudio) return { discard: true }
  const settings: AudioSettings = { quality: CONVERT_QUALITY[options.quality] }
  if (options.mono) settings.numberOfChannels = 1
  if (changesSound(options)) {
    const { AudioSample } = await import('mediabunny')
    const gain = (options.normalize ? normalizeGain(await scanAudioPeak(file, {}, signal)) : 1) * options.gain
    const { speed } = options
    settings.process = processChunks(AudioSample, (chunk) => {
      const changed = speed === 1 ? chunk : speedUpChunk(chunk, speed)
      applyGain(changed.planes, gain)
      return changed
    })
  }
  return settings
}

/**
 * Converts one video or sound file, and can turn, flip, crop, shrink, speed up or change the volume on the way.
 * Copies picture and sound untouched when the new format can hold them and nothing changes
 * (MOV to MP4 is often instant); otherwise encodes again at the chosen quality.
 */
export const convertMedia = async (file: File | Blob, input: ConvertOptions = {}): Promise<ConvertResult> => {
  const options = resolveConvertOptions(input)
  const name = 'name' in file ? file.name : 'media'

  const blob = await runConversion({
    file,
    format: options.format,
    video: await pictureSettings(file, options),
    audio: await soundSettings(file, options, input.signal),
    ...(input.signal && { signal: input.signal }),
    ...(input.onProgress && { onProgress: input.onProgress }),
  })
  return {
    blob,
    name: outputName(name, options.format, resultSuffix(options)),
    format: options.format,
    bytesBefore: file.size,
    bytesAfter: blob.size,
  }
}
