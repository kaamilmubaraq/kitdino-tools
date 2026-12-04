/** The file formats the media tools can write, and the names we give results. */

export type MediaFormatId = 'mp4' | 'webm' | 'mov' | 'mkv' | 'm4a' | 'ogg' | 'wav' | 'flac' | 'weba' | 'mp3'

export interface MediaFormat {
  id: MediaFormatId
  /** Shown to people: "MP4". */
  label: string
  /** `video` formats keep the picture, `audio` formats keep only the sound. */
  kind: 'video' | 'audio'
  extension: string
  mime: string
  /** One short line for the picker. */
  note: string
  /** Browsers can copy this format but not write new sound into it (MP3, FLAC), so it is never offered as a target. */
  copyOnly?: true
}

export const MEDIA_FORMATS: Readonly<Record<MediaFormatId, MediaFormat>> = {
  mp4: {
    id: 'mp4',
    label: 'MP4',
    kind: 'video',
    extension: 'mp4',
    mime: 'video/mp4',
    note: 'Plays everywhere',
  },
  webm: {
    id: 'webm',
    label: 'WebM',
    kind: 'video',
    extension: 'webm',
    mime: 'video/webm',
    note: 'Small, great for the web',
  },
  mov: {
    id: 'mov',
    label: 'MOV',
    kind: 'video',
    extension: 'mov',
    mime: 'video/quicktime',
    note: 'Apple QuickTime',
  },
  mkv: {
    id: 'mkv',
    label: 'MKV',
    kind: 'video',
    extension: 'mkv',
    mime: 'video/x-matroska',
    note: 'Flexible container',
  },
  m4a: {
    id: 'm4a',
    label: 'M4A',
    kind: 'audio',
    extension: 'm4a',
    mime: 'audio/mp4',
    note: 'AAC sound, plays everywhere',
  },
  ogg: {
    id: 'ogg',
    label: 'OGG',
    kind: 'audio',
    extension: 'ogg',
    mime: 'audio/ogg',
    note: 'Open format, small files',
  },
  wav: {
    id: 'wav',
    label: 'WAV',
    kind: 'audio',
    extension: 'wav',
    mime: 'audio/wav',
    note: 'Uncompressed, large',
  },
  flac: {
    id: 'flac',
    label: 'FLAC',
    kind: 'audio',
    extension: 'flac',
    mime: 'audio/flac',
    note: 'Lossless, only for trimming FLAC files',
    copyOnly: true,
  },
  mp3: {
    id: 'mp3',
    label: 'MP3',
    kind: 'audio',
    extension: 'mp3',
    mime: 'audio/mpeg',
    note: 'Only for trimming MP3 files',
    copyOnly: true,
  },
  weba: {
    id: 'weba',
    label: 'WebM audio',
    kind: 'audio',
    extension: 'weba',
    mime: 'audio/webm',
    note: 'Opus sound in WebM',
  },
}

export const VIDEO_FORMAT_IDS = (Object.values(MEDIA_FORMATS) as MediaFormat[])
  .filter((f) => f.kind === 'video')
  .map((f) => f.id)
export const AUDIO_FORMAT_IDS = (Object.values(MEDIA_FORMATS) as MediaFormat[])
  .filter((f) => f.kind === 'audio' && !f.copyOnly)
  .map((f) => f.id)

export const isMediaFormatId = (value: string | undefined): value is MediaFormatId =>
  value !== undefined && Object.hasOwn(MEDIA_FORMATS, value)

/** `holiday.MOV` becomes `holiday`. */
export const stem = (name: string) => name.replace(/\.[^./\\]+$/, '') || name

/** `outputName('holiday.mov', 'mp4')` is `holiday.mp4`; with a suffix, `holiday-compressed.mp4`. */
export const outputName = (inputName: string, format: MediaFormatId, suffix = ''): string => {
  const base = stem(inputName)
  const same = base === inputName ? `${base}-converted` : base
  return `${suffix ? `${base}-${suffix}` : same}.${MEDIA_FORMATS[format].extension}`
}

/**
 * The format to write when the person said "keep the format": the container we read, as Mediabunny names it.
 * `needsEncoding` is true when sound must be written fresh (fades): browsers cannot write MP3 (it becomes M4A) or FLAC (WAV).
 */
export const sameFormatAs = (
  inputFormatName: string,
  hasVideo: boolean,
  needsEncoding = false,
): MediaFormatId => {
  switch (inputFormatName) {
    case 'QuickTime File Format':
      return hasVideo ? 'mov' : 'm4a'
    case 'WebM':
      return hasVideo ? 'webm' : 'weba'
    case 'Matroska':
      return hasVideo ? 'mkv' : 'weba'
    case 'WAVE':
      return 'wav'
    case 'FLAC':
      return needsEncoding ? 'wav' : 'flac'
    case 'Ogg':
      return 'ogg'
    case 'MP3':
      return needsEncoding ? 'm4a' : 'mp3'
    default:
      return hasVideo ? 'mp4' : 'm4a'
  }
}
