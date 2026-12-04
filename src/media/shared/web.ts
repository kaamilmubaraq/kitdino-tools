/**
 * The browser side of the media tools: open a file, read what is in it, and run one conversion with Mediabunny
 * (MPL-2.0), which uses the browser's own WebCodecs, so nothing is uploaded and no codec is downloaded.
 *
 * Mediabunny is imported inside the functions, so a page only loads it when someone starts working.
 */

import type {
  AudioSample,
  ConversionAudioOptions,
  ConversionCopyOptions,
  ConversionVideoOptions,
  CropRectangle,
  Input,
  OutputFormat,
  VideoSample,
} from 'mediabunny'
import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import { peakOf, readChunk } from './audio'
import { MEDIA_FORMATS, type MediaFormatId } from './formats'
import { type DiscardReason, explainDiscards, hasWebCodecs, WEBCODECS_MESSAGE } from './support'

export const loadMediabunny = () => import('mediabunny')
type Mediabunny = Awaited<ReturnType<typeof loadMediabunny>>

/** How good the picture or sound should be when it has to be encoded again. */
export type QualityLevel = 'very-low' | 'low' | 'medium' | 'high' | 'very-high'

export interface VideoSettings {
  quality?: QualityLevel
  /** Bits per second. Wins over `quality`. */
  bitrate?: number
  /** Fixed bitrate (best for hitting a file size) instead of variable. */
  constantBitrate?: boolean
  width?: number
  height?: number
  /** Re-encode even when the picture could be copied untouched (needed to change size or bitrate). */
  forceTranscode?: boolean
  /** Drop the picture. */
  discard?: boolean
  /** Extra clockwise turn in degrees (0, 90, 180, 270), applied before flip, crop and resize. */
  rotate?: 0 | 90 | 180 | 270
  /** Mirror left to right, after the turn. */
  flip?: boolean
  /** Part of the (turned) picture to keep, in pixels. */
  crop?: CropRectangle
  /** Most frames per second to write. */
  frameRate?: number
  /** Changes each frame on the way through; a result with new timestamps changes the speed. */
  process?: (sample: VideoSample) => VideoSample
}

export interface AudioSettings {
  quality?: QualityLevel
  bitrate?: number
  discard?: boolean
  /** Changes sound as it passes through (fades, volume, speed). Forces re-encoding. */
  process?: (sample: AudioSample) => AudioSample | null
  /** 1 mixes down to mono. */
  numberOfChannels?: number
}

export interface ConversionJob extends RunOptions {
  file: Blob
  format: MediaFormatId
  video?: VideoSettings
  audio?: AudioSettings
  /** Seconds in the input to keep. */
  trim?: { start?: number; end?: number }
  /** `false` always re-encodes; options let a cut start up to `boundaryTolerance` seconds early to copy untouched. */
  copy?: ConversionCopyOptions | false
}

/** What a file contains. */
export interface MediaInfo {
  /** Seconds. */
  duration: number
  hasVideo: boolean
  hasAudio: boolean
  width?: number
  height?: number
  /** Frames per second, estimated from the first frames. */
  frameRate?: number
  /** `MP4`, `WebM`, `WAVE`... as named by Mediabunny. */
  formatName: string
  videoCodec?: string
  audioCodec?: string
}

/** Opens a file for reading. Throws a friendly error when it is not media we understand. */
export const openInput = async (file: Blob): Promise<{ mb: Mediabunny; input: Input }> => {
  const mb = await loadMediabunny()
  const input = new mb.Input({ source: new mb.BlobSource(file), formats: mb.ALL_FORMATS })
  try {
    await input.getFormat()
  } catch (error) {
    input.dispose()
    if (error instanceof mb.UnsupportedInputFormatError) {
      throw new ToolError(
        'We could not read this file. It may be damaged, or a format browsers cannot open (for example AVI or WMV). MP4, MOV, WebM, MKV, MP3, WAV, M4A, OGG and FLAC work.',
        'media-unreadable',
        { cause: error },
      )
    }
    throw error
  }
  return { mb, input }
}

/** Reads length, size and codecs without decoding anything. */
export const probeMedia = async (file: Blob): Promise<MediaInfo> => {
  const { input } = await openInput(file)
  try {
    const [video, audio, format] = await Promise.all([
      input.getPrimaryVideoTrack(),
      input.getPrimaryAudioTrack(),
      input.getFormat(),
    ])
    // The header can be wrong (browser recordings are fragmented and say 0.1 s), so measure the last packet.
    const duration =
      (await input.computeDuration().catch(() => undefined)) ?? (await input.getDurationFromMetadata()) ?? 0
    const info: MediaInfo = {
      duration,
      hasVideo: video !== null,
      hasAudio: audio !== null,
      formatName: format.name,
    }
    if (video) {
      info.width = await video.getDisplayWidth()
      info.height = await video.getDisplayHeight()
      const codec = await video.getCodec()
      if (codec) info.videoCodec = codec
      const stats = await video.computePacketStats(60).catch(() => undefined)
      if (stats && Number.isFinite(stats.averagePacketRate))
        info.frameRate = Math.round(stats.averagePacketRate * 100) / 100
    }
    if (audio) {
      const codec = await audio.getCodec()
      if (codec) info.audioCodec = codec
    }
    if (!(info.duration > 0))
      throw new ToolError('This file has no playable length. It may be empty or damaged.', 'media-empty')
    return info
  } finally {
    input.dispose()
  }
}

const outputFormatFor = (mb: Mediabunny, id: MediaFormatId): OutputFormat => {
  switch (id) {
    case 'mp4':
    case 'm4a':
      return new mb.Mp4OutputFormat({ fastStart: 'in-memory' })
    case 'mov':
      return new mb.MovOutputFormat({ fastStart: 'in-memory' })
    case 'webm':
    case 'weba':
      return new mb.WebMOutputFormat()
    case 'mkv':
      return new mb.MkvOutputFormat()
    case 'ogg':
      return new mb.OggOutputFormat()
    case 'wav':
      return new mb.WavOutputFormat()
    case 'flac':
      return new mb.FlacOutputFormat()
    case 'mp3':
      return new mb.Mp3OutputFormat()
  }
}

const qualityOf = (
  mb: Mediabunny,
  settings: { quality?: QualityLevel; bitrate?: number; constantBitrate?: boolean },
) => {
  if (settings.bitrate !== undefined) {
    return new mb.Quality({
      bitrate: Math.round(settings.bitrate),
      bitrateMode: settings.constantBitrate ? 'constant' : 'variable',
    })
  }
  return settings.quality ? new mb.Quality(settings.quality) : undefined
}

const toVideoOptions = (mb: Mediabunny, settings: VideoSettings = {}): ConversionVideoOptions => {
  const quality = qualityOf(mb, settings)
  const sized = settings.width !== undefined && settings.height !== undefined
  return {
    ...(settings.discard && { discard: true }),
    ...(quality && { quality }),
    ...(settings.width !== undefined && { width: settings.width }),
    ...(settings.height !== undefined && { height: settings.height }),
    ...(sized && { fit: 'fill' as const }),
    ...(settings.forceTranscode && { forceTranscode: true }),
    ...(settings.rotate && { rotate: settings.rotate }),
    ...(settings.flip && { flip: true }),
    ...(settings.crop && { crop: settings.crop }),
    ...(settings.frameRate !== undefined && { frameRate: settings.frameRate }),
    ...(settings.process && { process: settings.process }),
  }
}

const toAudioOptions = (mb: Mediabunny, settings: AudioSettings = {}): ConversionAudioOptions => {
  const quality = qualityOf(mb, settings)
  return {
    ...(settings.discard && { discard: true }),
    ...(quality && { quality }),
    ...(settings.process && { process: settings.process }),
    ...(settings.numberOfChannels !== undefined && { numberOfChannels: settings.numberOfChannels }),
  }
}

const abortError = (signal: AbortSignal) => signal.reason ?? new DOMException('Cancelled', 'AbortError')

/**
 * Converts, trims, resizes or re-encodes one file and returns the result in memory.
 * Needs WebCodecs only when something must be encoded or decoded; WAV and plain copies work without it.
 * Copies the original picture and sound untouched whenever nothing needs to change, which is fast and lossless.
 */
export const runConversion = async (job: ConversionJob): Promise<Blob> => {
  const { signal, onProgress } = job
  signal?.throwIfAborted()
  const target = MEDIA_FORMATS[job.format]
  const { mb, input } = await openInput(job.file)

  try {
    const hasVideo = (await input.getPrimaryVideoTrack()) !== null
    const hasAudio = (await input.getPrimaryAudioTrack()) !== null
    if (target.kind === 'video' && !hasVideo) {
      throw new ToolError(
        `This file has no picture, so it cannot become ${target.label} video. Choose an audio format instead.`,
        'media-no-video',
      )
    }
    if (target.kind === 'audio' && !hasAudio) {
      throw new ToolError(
        'This file has no sound to save. Pick a file with an audio track.',
        'media-no-audio',
      )
    }

    const output = new mb.Output({ format: outputFormatFor(mb, job.format), target: new mb.BufferTarget() })
    const video = toVideoOptions(mb, target.kind === 'audio' ? { discard: true } : job.video)
    const audio = toAudioOptions(mb, job.audio)
    const conversion = await mb.Conversion.init({
      input,
      output,
      video,
      audio,
      showWarnings: false,
      ...(job.trim && { trim: job.trim }),
      ...(job.copy !== undefined && { copy: job.copy }),
    })

    const lost = conversion.discardedTracks.filter(
      (item) =>
        (item.track.isVideoTrack() || item.track.isAudioTrack()) &&
        isProblem(item.reason, item.track.isVideoTrack() ? !video.discard : !audio.discard),
    )
    if (!conversion.isValid || lost.length) {
      if (!hasWebCodecs()) throw new ToolError(WEBCODECS_MESSAGE, 'media-no-webcodecs')
      throw new ToolError(
        explainDiscards(
          lost.map((item) => item.reason),
          target.label,
        ),
        'media-unsupported',
      )
    }

    if (onProgress) conversion.onProgress = (fraction) => onProgress(Math.min(fraction, 0.99))
    const stop = () => void conversion.cancel()
    signal?.addEventListener('abort', stop, { once: true })
    try {
      await conversion.execute()
    } catch (error) {
      if (signal?.aborted) throw abortError(signal)
      throw error
    } finally {
      signal?.removeEventListener('abort', stop)
    }

    const buffer = output.target.buffer
    if (!buffer)
      throw new ToolError('The converted file came out empty. Try another file.', 'media-empty-output')
    onProgress?.(1)
    return new Blob([buffer], { type: target.mime })
  } finally {
    input.dispose()
  }
}

/** A dropped track only matters when we wanted it and it was not dropped on purpose. */
const isProblem = (reason: DiscardReason, wanted: boolean): boolean =>
  wanted &&
  (reason === 'undecodable_source_codec' ||
    reason === 'unknown_source_codec' ||
    reason === 'no_encodable_target_codec' ||
    reason === 'cannot_copy')

/**
 * Finds the loudest sample of a file's sound (0 to 1 and above), by decoding it once. Pass `range` to look at
 * only the part that will be kept. Needs nothing but the sound track, so it also works for WAV in Node.
 */
export const scanAudioPeak = async (
  file: Blob,
  range: { start?: number; end?: number } = {},
  signal?: AbortSignal,
): Promise<number> => {
  const { mb, input } = await openInput(file)
  try {
    const track = await input.getPrimaryAudioTrack()
    if (!track) return 0
    const sink = new mb.AudioSampleSink(track)
    let peak = 0
    for await (const sample of sink.samples(range.start, range.end)) {
      signal?.throwIfAborted()
      peak = Math.max(peak, peakOf(readChunk(sample).planes))
      sample.close()
    }
    return peak
  } finally {
    input.dispose()
  }
}
