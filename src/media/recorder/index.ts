/**
 * recorder: pure helpers for the voice, screen and camera recorders: which file type to record, names, the clock.
 * The recording itself is in `web.ts` and uses the browser's own `MediaRecorder`, so nothing leaves the device.
 */

import type { RunOptions } from '../../shared/options'

export type RecorderKind = 'voice' | 'screen' | 'webcam'

/** Best first. WebM is what Chrome and Firefox write; Safari writes MP4. */
const AUDIO_TYPES = [
  'audio/webm;codecs=opus',
  'audio/mp4;codecs=mp4a.40.2',
  'audio/ogg;codecs=opus',
  'audio/webm',
  'audio/mp4',
]
const VIDEO_TYPES = [
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp8,opus',
  'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
  'video/mp4',
  'video/webm',
]

/** The first recording type the browser supports, or `undefined` when it cannot record this kind at all. */
export const pickMimeType = (
  kind: 'audio' | 'video',
  isSupported: (mime: string) => boolean,
): string | undefined => (kind === 'audio' ? AUDIO_TYPES : VIDEO_TYPES).find(isSupported)

/** File extension for a recorded type: `audio/mp4;codecs=...` is `m4a`, `video/webm` is `webm`. */
export const extensionForMime = (mime: string): string => {
  const [type = ''] = mime.split(';')
  switch (type.trim().toLowerCase()) {
    case 'audio/mp4':
      return 'm4a'
    case 'video/mp4':
      return 'mp4'
    case 'audio/ogg':
      return 'ogg'
    default:
      return 'webm'
  }
}

const LABELS: Record<RecorderKind, string> = {
  voice: 'voice-recording',
  screen: 'screen-recording',
  webcam: 'camera-recording',
}

/** `voice-recording-2026-12-04-1530.webm`, from the local time. */
export const recordingName = (kind: RecorderKind, date: Date, mime: string): string => {
  const two = (value: number) => String(value).padStart(2, '0')
  const day = `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
  return `${LABELS[kind]}-${day}-${two(date.getHours())}${two(date.getMinutes())}.${extensionForMime(mime)}`
}

/** The recording clock: `0:07`, `12:30`, `1:02:03`. */
export const formatClock = (milliseconds: number): string => {
  const total = Math.max(0, Math.floor(milliseconds / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = String(total % 60).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

export interface StartRecordingOptions extends Pick<RunOptions, 'signal'> {
  kind: RecorderKind
  /** Screen recorder: also record the microphone. */
  microphone?: boolean
  /** Screen recorder: also record the sound of the shared tab or screen (the browser asks which). */
  systemAudio?: boolean
  /** Called about four times a second with the time recorded so far, not counting pauses. */
  onTick?: (milliseconds: number) => void
  /** Called with the loudness from 0 to 1, for a level meter. */
  onLevel?: (level: number) => void
  /** Called when recording stops by itself, for example when the person ends screen sharing in the browser bar. */
  onEnded?: (recording: Recording) => void
}

export interface Recording {
  blob: Blob
  name: string
  mime: string
  /** Milliseconds recorded. */
  duration: number
  /** True when the recording came from a screen or camera, so it has a picture. */
  hasVideo: boolean
}

export interface RecorderSession {
  /** Live picture for a preview, when there is one. */
  readonly stream: MediaStream
  readonly state: 'recording' | 'paused' | 'stopped'
  pause(): void
  resume(): void
  /** Finishes the file and returns it. */
  stop(): Promise<Recording>
  /** Throws the recording away. */
  cancel(): void
}

/** What this browser can record. */
export interface RecorderSupport {
  voice: boolean
  webcam: boolean
  screen: boolean
}
