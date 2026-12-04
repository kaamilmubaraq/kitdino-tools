/**
 * Real files through Mediabunny in Node. WAV needs no WebCodecs, so these run here; the video paths that need
 * encoders are checked in a browser (see README).
 */

import { trimAudio } from '../audio-trim/web'
import { convertMedia } from '../media-convert/web'
import { trimMedia } from '../media-trim/web'
import { audioWav, durationOf, readWavSamples } from './testing'
import { probeMedia } from './web'

describe('media engines on a WAV file (Node)', () => {
  const wav = audioWav({ seconds: 3, sampleRate: 8000 })

  it('reads length and kind', async () => {
    const info = await probeMedia(wav)
    expect(info).toMatchObject({ hasAudio: true, hasVideo: false, formatName: 'WAVE' })
    expect(info.duration).toBeCloseTo(3, 1)
  })

  it('trims by copying', async () => {
    const result = await trimMedia(wav, { start: 1, end: 2 })
    expect(result.name).toBe('tone-trimmed.wav')
    expect(await durationOf(result.blob)).toBeCloseTo(1, 1)
    expect(result.bytesAfter).toBeLessThan(result.bytesBefore)
  })

  it('converts a WAV to a WAV at the same length', async () => {
    const result = await convertMedia(audioWav({ seconds: 2, sampleRate: 8000 }), { format: 'wav' })
    expect(result.format).toBe('wav')
    expect(await durationOf(result.blob)).toBeCloseTo(2, 1)
  })

  it('refuses a video format for a sound file', async () => {
    await expect(convertMedia(wav, { format: 'mp4' })).rejects.toThrow('no picture')
  })

  it('fades the start and end', async () => {
    const result = await trimAudio(audioWav({ seconds: 2, sampleRate: 8000, amplitude: 0.8 }), {
      fadeIn: 0.5,
      fadeOut: 0.5,
    })
    const samples = await readWavSamples(result.blob)
    const peak = (from: number, to: number) =>
      Math.max(...samples.slice(Math.floor(from * 8000), Math.floor(to * 8000)).map(Math.abs))
    expect(peak(0, 0.05)).toBeLessThan(0.15)
    expect(peak(0.9, 1.1)).toBeGreaterThan(0.7)
    expect(peak(1.95, 2)).toBeLessThan(0.15)
  })

  it('rejects a trim outside the file', async () => {
    await expect(trimMedia(wav, { start: 10 })).rejects.toThrow('after the end')
  })

  it('rejects something that is not media', async () => {
    await expect(probeMedia(new Blob(['not media at all, just words']))).rejects.toThrow('could not read')
  })
})
