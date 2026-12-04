/** media-trim in the browser. Needs WebCodecs when the cut has to be encoded again; see `shared/web.ts`. */

import { outputName, sameFormatAs } from '../shared/formats'
import { probeMedia, runConversion } from '../shared/web'
import { COPY_TOLERANCE_SECONDS, resolveTrimRange, type TrimOptions, type TrimResult } from './index'

/** Cuts a video or sound file to `start`..`end`, keeping its format. */
export const trimMedia = async (file: File | Blob, input: TrimOptions = {}): Promise<TrimResult> => {
  const info = await probeMedia(file)
  const range = resolveTrimRange(input, info.duration)
  const format = sameFormatAs(info.formatName, info.hasVideo)
  const name = 'name' in file ? file.name : 'media'

  const blob = await runConversion({
    file,
    format,
    trim: range,
    copy:
      input.reencode === 'always' && format !== 'mp3'
        ? false
        : { mode: 'preferred', boundaryPolicy: 'expand', boundaryTolerance: COPY_TOLERANCE_SECONDS },
    ...(input.signal && { signal: input.signal }),
    ...(input.onProgress && { onProgress: input.onProgress }),
  })
  return {
    blob,
    name: outputName(name, format, 'trimmed'),
    start: range.start,
    end: range.end,
    bytesBefore: file.size,
    bytesAfter: blob.size,
  }
}
