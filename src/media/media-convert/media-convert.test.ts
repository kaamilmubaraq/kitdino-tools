import { parseConvertMode, resolveConvertOptions } from './index'

describe('parseConvertMode', () => {
  it('reads formats, mute and unknown modes', () => {
    expect(parseConvertMode('webm')).toEqual({ format: 'webm', removeAudio: false })
    expect(parseConvertMode('mute')).toEqual({ format: 'mp4', removeAudio: true })
    expect(parseConvertMode('nonsense')).toEqual({ format: 'mp4', removeAudio: false })
    expect(parseConvertMode(undefined)).toEqual({ format: 'mp4', removeAudio: false })
  })
})

describe('resolveConvertOptions', () => {
  it('fills in defaults', () => {
    expect(resolveConvertOptions({})).toEqual({
      format: 'mp4',
      quality: 'high',
      maxShortSide: 0,
      removeAudio: false,
    })
  })

  it('rejects removing the sound when saving only sound', () => {
    expect(() => resolveConvertOptions({ format: 'wav', removeAudio: true })).toThrow('Removing the sound')
  })

  it('rejects a bad picture size and an unknown format', () => {
    expect(() => resolveConvertOptions({ maxShortSide: -5 })).toThrow('pixels')
    expect(() => resolveConvertOptions({ format: 'avi' as never })).toThrow('Pick a format')
  })
})
