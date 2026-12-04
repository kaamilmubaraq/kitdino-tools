import { CONVERT_TARGETS, convertedName, DEFAULT_ICO_SIZES, resolveConvertOptions } from './index'

describe('resolveConvertOptions', () => {
  it('fills in defaults', () => {
    expect(resolveConvertOptions({ to: 'jpeg' })).toEqual({
      to: 'jpeg',
      quality: undefined,
      background: '#ffffff',
      engine: 'fast',
      lossless: false,
      maxSide: undefined,
      icoSizes: DEFAULT_ICO_SIZES,
      targetBytes: undefined,
      keepMetadata: false,
    })
  })

  it('accepts a percent quality and sorts and dedupes icon sizes', () => {
    const options = resolveConvertOptions({ to: 'ico', quality: 80, icoSizes: [48, 16, 16, 32] })
    expect(options.quality).toBe(0.8)
    expect(options.icoSizes).toEqual([16, 32, 48])
  })

  it('takes a target size for lossy formats and keeps the metadata choice', () => {
    const options = resolveConvertOptions({ to: 'webp', targetBytes: 50_000, keepMetadata: true })
    expect(options.targetBytes).toBe(50_000)
    expect(options.keepMetadata).toBe(true)
  })

  it('knows every target', () => {
    for (const to of CONVERT_TARGETS) expect(resolveConvertOptions({ to }).to).toBe(to)
  })

  it('rejects bad input with a friendly message', () => {
    expect(() => resolveConvertOptions({ to: 'gif' as never })).toThrow(/cannot save pictures as "gif"/)
    expect(() => resolveConvertOptions({ to: 'jpeg', background: 'white' })).toThrow(/#ffffff/)
    expect(() => resolveConvertOptions({ to: 'png', maxSide: 0 })).toThrow(/at least 1/)
    expect(() => resolveConvertOptions({ to: 'ico', icoSizes: [512] })).toThrow(/1 to 256/)
    expect(() => resolveConvertOptions({ to: 'ico', icoSizes: [16.5] })).toThrow(/whole numbers/)
    expect(() => resolveConvertOptions({ to: 'png', targetBytes: 50_000 })).toThrow(/Only JPG, WebP and AVIF/)
    expect(() => resolveConvertOptions({ to: 'jpeg', targetBytes: 100 })).toThrow(/at least 1 KB/)
  })
})

describe('convertedName', () => {
  it('swaps the extension', () => {
    expect(convertedName('IMG_0042.HEIC', 'jpeg')).toBe('IMG_0042.jpg')
    expect(convertedName('logo.final.png', 'ico')).toBe('logo.final.ico')
    expect(convertedName('noext', 'webp')).toBe('noext.webp')
  })
})
