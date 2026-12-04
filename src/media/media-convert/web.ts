/** media-convert in the browser. Needs WebCodecs; see `shared/web.ts`. */

import { fitShortestSide } from '../shared/bitrate'
import { outputName } from '../shared/formats'
import { probeMedia, runConversion, type VideoSettings } from '../shared/web'
import { CONVERT_QUALITY, type ConvertOptions, type ConvertResult, resolveConvertOptions } from './index'

/**
 * Converts one video or sound file. Copies picture and sound untouched when the new format can hold them
 * (MOV to MP4 is often instant); otherwise encodes again at the chosen quality.
 */
export const convertMedia = async (file: File | Blob, input: ConvertOptions = {}): Promise<ConvertResult> => {
  const options = resolveConvertOptions(input)
  const name = 'name' in file ? file.name : 'media'
  const level = CONVERT_QUALITY[options.quality]

  const video: VideoSettings = { quality: level }
  if (options.maxShortSide > 0) {
    const info = await probeMedia(file)
    if (info.width && info.height && Math.min(info.width, info.height) > options.maxShortSide) {
      Object.assign(video, fitShortestSide(info.width, info.height, options.maxShortSide))
    }
  }

  const blob = await runConversion({
    file,
    format: options.format,
    video,
    audio: options.removeAudio ? { discard: true } : { quality: level },
    ...(input.signal && { signal: input.signal }),
    ...(input.onProgress && { onProgress: input.onProgress }),
  })
  return {
    blob,
    name: outputName(name, options.format, options.removeAudio ? 'muted' : ''),
    format: options.format,
    bytesBefore: file.size,
    bytesAfter: blob.size,
  }
}
