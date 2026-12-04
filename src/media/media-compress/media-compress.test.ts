import {
  COMPRESS_PRESETS,
  estimateCompressedBytes,
  MIN_TARGET_BYTES,
  parseCompressMode,
  resolveCompressOptions,
} from './index'

describe('resolveCompressOptions', () => {
  it('defaults to a balanced MP4', () => {
    expect(resolveCompressOptions({})).toEqual({
      mode: 'quality',
      preset: 'balanced',
      targetBytes: undefined,
      format: 'mp4',
      maxFrameRate: 0,
    })
  })

  it('takes a frame rate limit and rejects a bad one', () => {
    expect(resolveCompressOptions({ maxFrameRate: 24 }).maxFrameRate).toBe(24)
    expect(() => resolveCompressOptions({ maxFrameRate: -1 })).toThrow('frame rate')
  })

  it('needs a sensible target size in target-size mode', () => {
    expect(() => resolveCompressOptions({ mode: 'target-size' })).toThrow('target size')
    expect(() => resolveCompressOptions({ mode: 'target-size', targetBytes: MIN_TARGET_BYTES - 1 })).toThrow(
      'target size',
    )
    expect(resolveCompressOptions({ mode: 'target-size', targetBytes: 8_000_000 }).targetBytes).toBe(
      8_000_000,
    )
  })

  it('rejects an unknown preset', () => {
    expect(() => resolveCompressOptions({ preset: 'tiny' as never })).toThrow('preset')
  })

  it('shrinks more with each preset', () => {
    const sides = [COMPRESS_PRESETS.balanced, COMPRESS_PRESETS.small, COMPRESS_PRESETS.smallest].map(
      (p) => p.maxShortSide,
    )
    expect(sides).toEqual([...sides].sort((a, b) => b - a))
  })
})

describe('parseCompressMode', () => {
  it('reads size pages', () => {
    expect(parseCompressMode('size-10')).toEqual({ mode: 'target-size', megabytes: 10 })
    expect(parseCompressMode('target-size')).toEqual({ mode: 'target-size', megabytes: 25 })
    expect(parseCompressMode('quality')).toEqual({ mode: 'quality', megabytes: 25 })
    expect(parseCompressMode(undefined).mode).toBe('quality')
  })
})

describe('estimateCompressedBytes', () => {
  const clip = { duration: 60, width: 1920, height: 1080, hasAudio: true, bytes: 500_000_000 }

  it('gives smaller files for smaller presets', () => {
    const sizes = (['high', 'balanced', 'smallest'] as const).map((preset) =>
      estimateCompressedBytes({ ...clip, preset }),
    )
    expect(sizes[0]).toBeGreaterThan(sizes[1] as number)
    expect(sizes[1]).toBeGreaterThan(sizes[2] as number)
  })

  it('never goes above the original and leaves out sound when there is none', () => {
    expect(estimateCompressedBytes({ ...clip, bytes: 1_000, preset: 'high' })).toBe(1_000)
    const silent = estimateCompressedBytes({ ...clip, hasAudio: false, preset: 'balanced' })
    expect(silent).toBeLessThan(estimateCompressedBytes({ ...clip, preset: 'balanced' }))
  })

  it('returns zero for a clip with no length', () => {
    expect(estimateCompressedBytes({ ...clip, duration: 0, preset: 'balanced' })).toBe(0)
    expect(estimateCompressedBytes({ ...clip, duration: -5, preset: 'balanced' })).toBe(0)
  })
})
