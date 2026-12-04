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

describe('sound options on a WAV file (Node)', () => {
  const peakOfSamples = (samples: number[]) => Math.max(...samples.map(Math.abs))

  it('changes the volume', async () => {
    const quiet = await convertMedia(audioWav({ seconds: 1, sampleRate: 8000, amplitude: 0.4 }), {
      format: 'wav',
      volume: 50,
    })
    expect(quiet.name).toBe('tone-volume.wav')
    expect(peakOfSamples(await readWavSamples(quiet.blob))).toBeCloseTo(0.2, 1)

    const loud = await convertMedia(audioWav({ seconds: 1, sampleRate: 8000, amplitude: 0.4 }), {
      format: 'wav',
      volume: 200,
    })
    expect(peakOfSamples(await readWavSamples(loud.blob))).toBeCloseTo(0.8, 1)
  })

  it('never clips a big boost', async () => {
    const boosted = await convertMedia(audioWav({ seconds: 1, sampleRate: 8000, amplitude: 0.9 }), {
      format: 'wav',
      volume: 300,
    })
    expect(peakOfSamples(await readWavSamples(boosted.blob))).toBeLessThanOrEqual(1)
  })

  it('normalizes quiet sound up to about -1 dB, and loud sound down', async () => {
    const target = 10 ** (-1 / 20)
    for (const amplitude of [0.1, 1]) {
      const result = await convertMedia(audioWav({ seconds: 1, sampleRate: 8000, amplitude }), {
        format: 'wav',
        normalize: true,
      })
      expect(peakOfSamples(await readWavSamples(result.blob))).toBeCloseTo(target, 1)
    }
  })

  it('plays twice as fast in half the time, and slower in more', async () => {
    const fast = await convertMedia(audioWav({ seconds: 2, sampleRate: 8000 }), { format: 'wav', speed: 2 })
    expect(await durationOf(fast.blob)).toBeCloseTo(1, 1)
    expect(fast.name).toBe('tone-2x.wav')
    const slow = await convertMedia(audioWav({ seconds: 2, sampleRate: 8000 }), { format: 'wav', speed: 0.5 })
    expect(await durationOf(slow.blob)).toBeCloseTo(4, 1)
  })

  it('normalizes only the kept part when cutting', async () => {
    // Quiet start, then loud: cutting the loud part and normalizing must scale to that part.
    const result = await trimAudio(audioWav({ seconds: 2, sampleRate: 8000, amplitude: 0.2 }), {
      start: 0.5,
      end: 1.5,
      normalize: true,
      format: 'wav',
    })
    expect(peakOfSamples(await readWavSamples(result.blob))).toBeCloseTo(10 ** (-1 / 20), 1)
  })

  it('adds volume while fading', async () => {
    const result = await trimAudio(audioWav({ seconds: 2, sampleRate: 8000, amplitude: 0.3 }), {
      volume: 200,
      fadeIn: 0.5,
      format: 'wav',
    })
    const samples = await readWavSamples(result.blob)
    expect(peakOfSamples(samples.slice(0, 400))).toBeLessThan(0.3)
    expect(peakOfSamples(samples.slice(8000, 12000))).toBeCloseTo(0.6, 1)
  })

  it('rejects a volume outside the range', async () => {
    await expect(
      convertMedia(audioWav({ seconds: 1, sampleRate: 8000 }), { format: 'wav', volume: 500 }),
    ).rejects.toThrow('between 0% and 300%')
  })
})
