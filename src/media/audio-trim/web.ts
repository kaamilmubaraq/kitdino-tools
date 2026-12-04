/** audio-trim in the browser. Plain cuts copy the sound untouched; fades need WebCodecs to write the sound again. */

import { ToolError } from '../../shared/errors'
import { COPY_TOLERANCE_SECONDS } from '../media-trim'
import { applyGain, normalizeGain, processChunks, volumeToGain } from '../shared/audio'
import { outputName, sameFormatAs } from '../shared/formats'
import { probeMedia, runConversion, scanAudioPeak } from '../shared/web'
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
  const volume = volumeToGain(input.volume ?? 100)
  const changesSound = fading || volume !== 1 || Boolean(input.normalize)
  const format =
    input.format && input.format !== 'same'
      ? input.format
      : sameFormatAs(info.formatName, false, changesSound)
  const name = 'name' in file ? file.name : 'audio'

  const gain = (input.normalize ? normalizeGain(await scanAudioPeak(file, range, input.signal)) : 1) * volume
  const { AudioSample } = await import('mediabunny')
  let firstTimestamp: number | undefined
  const process = processChunks(AudioSample, (chunk) => {
    firstTimestamp ??= chunk.timestamp
    applyGain(chunk.planes, gain)
    applyFades(chunk.planes, chunk.sampleRate, chunk.timestamp - firstTimestamp, length, fadeIn, fadeOut)
    return chunk
  })

  const blob = await runConversion({
    file,
    format,
    trim: range,
    audio: changesSound ? { process } : {},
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
