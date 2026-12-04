/** Test helpers: make a small WAV file and read one back. Not part of the public API. */

/** A mono 16-bit WAV with a 440 Hz tone. */
export const audioWav = ({
  seconds,
  sampleRate,
  amplitude = 0.5,
}: {
  seconds: number
  sampleRate: number
  amplitude?: number
}): File => {
  const frames = Math.floor(seconds * sampleRate)
  const buffer = new ArrayBuffer(44 + frames * 2)
  const view = new DataView(buffer)
  const text = (offset: number, value: string) =>
    [...value].forEach((char, i) => {
      view.setUint8(offset + i, char.charCodeAt(0))
    })
  text(0, 'RIFF')
  view.setUint32(4, 36 + frames * 2, true)
  text(8, 'WAVE')
  text(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  text(36, 'data')
  view.setUint32(40, frames * 2, true)
  for (let i = 0; i < frames; i++) {
    view.setInt16(
      44 + i * 2,
      Math.round(Math.sin((2 * Math.PI * 440 * i) / sampleRate) * amplitude * 32767),
      true,
    )
  }
  return new File([buffer], 'tone.wav', { type: 'audio/wav' })
}

/** The samples of a mono 16-bit WAV as numbers from -1 to 1. */
export const readWavSamples = async (blob: Blob): Promise<number[]> => {
  const view = new DataView(await blob.arrayBuffer())
  let offset = 12
  while (offset + 8 <= view.byteLength) {
    const id = String.fromCharCode(...[0, 1, 2, 3].map((i) => view.getUint8(offset + i)))
    const size = view.getUint32(offset + 4, true)
    if (id === 'data') {
      const count = Math.floor(Math.min(size, view.byteLength - offset - 8) / 2)
      return Array.from({ length: count }, (_, i) => view.getInt16(offset + 8 + i * 2, true) / 32768)
    }
    offset += 8 + size
  }
  return []
}

/** Length in seconds of a WAV, from its header. */
export const durationOf = async (blob: Blob): Promise<number> => {
  const view = new DataView(await blob.slice(0, 44).arrayBuffer())
  return view.getUint32(40, true) / view.getUint32(28, true)
}
