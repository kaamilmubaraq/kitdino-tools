import { CODEC_MEGABYTES, codecsFor } from './codecs'

const file = (name: string, type = '') => ({ name, type })

describe('codecsFor', () => {
  it('asks for the HEIC decoder when a photo is HEIC, by name or by type', () => {
    expect(codecsFor([file('IMG_1.HEIC')])).toEqual(['heic'])
    expect(codecsFor([file('photo', 'image/heif')])).toEqual(['heic'])
  })

  it('asks for the AVIF encoder when the output is AVIF', () => {
    expect(codecsFor([file('a.jpg', 'image/jpeg')], { output: 'avif' })).toEqual(['avif-encode'])
    expect(codecsFor([file('a.heic')], { output: 'avif' })).toEqual(['heic', 'avif-encode'])
  })

  it('asks for nothing when no heavy codec is needed', () => {
    expect(codecsFor([file('a.png', 'image/png'), file('b.avif')], { output: 'webp' })).toEqual([])
    expect(codecsFor([])).toEqual([])
  })

  it('skips the HEIC decoder in browsers that open HEIC themselves', () => {
    expect(codecsFor([file('a.heic')], { nativeHeic: true })).toEqual([])
  })

  it('knows the size of every codec', () => {
    expect(CODEC_MEGABYTES.heic).toBeGreaterThan(1)
    expect(CODEC_MEGABYTES['avif-encode']).toBeGreaterThan(1)
  })
})
