/** audio-trim in the browser. Plain cuts copy the sound untouched; fades need WebCodecs to write the sound again. */

import { ToolError } from '../../shared/errors'
import { COPY_TOLERANCE_SECONDS } from '../media-trim'
import { outputName, sameFormatAs } from '../shared/formats'
import { probeMedia, runConversion } from '../shared/web'
import { type AudioTrimOptions, type AudioTrimResult, applyFades, fitFades, resolveAudioRange } from './index'

/** Cuts a sound file to `start`..`end` with optional fades. */
export const trimAudio = async (
  file: File | Blob,
  input: AudioTrimOptions = {},
): Promise<AudioTrimResult> => {
  const info = await probeMedia(file)
  if (!info.hasAudio)
    throw new ToolError('This file has no sound. Choose an audio file.', 'audio-trim-no-audio')
  const range = resolveAudioRange(input, info.duration)
  const length = range.end - range.start
  const { fadeIn, fadeOut } = fitFades(length, input.fadeIn, input.fadeOut)
  const fading = fadeIn > 0 || fadeOut > 0
  const format =
    input.format && input.format !== 'same' ? input.format : sameFormatAs(info.formatName, false, fading)
  const name = 'name' in file ? file.name : 'audio'

  const { AudioSample } = await import('mediabunny')
  let firstTimestamp: number | undefined
  const process = (sample: InstanceType<typeof AudioSample>) => {
    firstTimestamp ??= sample.timestamp
    const frames = sample.numberOfFrames
    const channels = sample.numberOfChannels
    const data = new Float32Array(frames * channels)
    for (let channel = 0; channel < channels; channel++) {
      sample.copyTo(data.subarray(channel * frames, (channel + 1) * frames), {
        planeIndex: channel,
        format: 'f32-planar',
      })
    }
    const planes = Array.from({ length: channels }, (_, channel) =>
      data.subarray(channel * frames, (channel + 1) * frames),
    )
    applyFades(planes, sample.sampleRate, sample.timestamp - firstTimestamp, length, fadeIn, fadeOut)
    return new AudioSample({
      data,
      format: 'f32-planar',
      numberOfChannels: channels,
      sampleRate: sample.sampleRate,
      timestamp: sample.timestamp,
    })
  }

  const blob = await runConversion({
    file,
    format,
    trim: range,
    audio: fading ? { process } : {},
    copy: { mode: 'preferred', boundaryPolicy: 'expand', boundaryTolerance: COPY_TOLERANCE_SECONDS },
    ...(input.signal && { signal: input.signal }),
    ...(input.onProgress && { onProgress: input.onProgress }),
  })
  return {
    blob,
    name: outputName(name, format, 'trimmed'),
    format,
    start: range.start,
    end: range.end,
    bytesBefore: file.size,
    bytesAfter: blob.size,
  }
}
