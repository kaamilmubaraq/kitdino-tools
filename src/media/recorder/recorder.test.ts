import { extensionForMime, formatClock, pickMimeType, recordingName } from './index'

describe('pickMimeType', () => {
  it('takes the first type the browser supports', () => {
    expect(pickMimeType('audio', (mime) => mime === 'audio/mp4')).toBe('audio/mp4')
    expect(pickMimeType('video', () => true)).toBe('video/webm;codecs=vp9,opus')
  })

  it('prefers WebM with Opus, then falls back to Safari types', () => {
    const safari = (mime: string) => mime.startsWith('video/mp4')
    expect(pickMimeType('video', safari)).toBe('video/mp4;codecs=avc1.42E01E,mp4a.40.2')
  })

  it('returns undefined when nothing works', () => {
    expect(pickMimeType('audio', () => false)).toBeUndefined()
  })
})

describe('extensionForMime', () => {
  it('maps recorded types to extensions', () => {
    expect(extensionForMime('audio/mp4;codecs=mp4a.40.2')).toBe('m4a')
    expect(extensionForMime('video/mp4')).toBe('mp4')
    expect(extensionForMime('audio/ogg;codecs=opus')).toBe('ogg')
    expect(extensionForMime('video/webm;codecs=vp9,opus')).toBe('webm')
    expect(extensionForMime('audio/webm')).toBe('webm')
  })
})

describe('recordingName', () => {
  it('uses local date and time', () => {
    expect(recordingName('voice', new Date(2026, 11, 4, 9, 5), 'audio/webm')).toBe(
      'voice-recording-2026-12-04-0905.webm',
    )
    expect(recordingName('screen', new Date(2026, 0, 31, 23, 59), 'video/mp4')).toBe(
      'screen-recording-2026-01-31-2359.mp4',
    )
  })
})

describe('formatClock', () => {
  it('shows minutes and seconds, and hours when needed', () => {
    expect(formatClock(0)).toBe('0:00')
    expect(formatClock(7_400)).toBe('0:07')
    expect(formatClock(750_000)).toBe('12:30')
    expect(formatClock(3_723_000)).toBe('1:02:03')
    expect(formatClock(-5)).toBe('0:00')
  })
})
