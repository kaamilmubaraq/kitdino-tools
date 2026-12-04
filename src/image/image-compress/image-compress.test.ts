import {
  COMPRESS_PRESETS,
  compressedName,
  outputFormatFor,
  resolveCompressOptions,
  savedFraction,
  searchQuality,
} from './index'

/** A made-up encoder: the size grows smoothly with quality, like a real one. */
const fakeEncoder =
  (calls: number[] = []) =>
  async (quality: number) => {
    calls.push(quality)
    return { output: `q${quality.toFixed(2)}`, size: Math.round(10_000 * quality ** 2) }
  }

describe('searchQuality', () => {
  it('finds the best quality that fits the target', async () => {
    const calls: number[] = []
    const found = await searchQuality(fakeEncoder(calls), { targetBytes: 4000 })
    expect(found.reachedTarget).toBe(true)
    expect(found.size).toBeLessThanOrEqual(4000)
    // the best fitting quality is sqrt(0.4) = 0.632; the search lands just under it
    expect(found.quality).toBeGreaterThan(0.62)
    expect(found.quality).toBeLessThanOrEqual(0.633)
    expect(found.tries).toBe(calls.length)
    expect(calls.length).toBeLessThanOrEqual(11)
  })

  it('stops at once when the best quality already fits', async () => {
    const found = await searchQuality(fakeEncoder(), { targetBytes: 50_000 })
    expect(found).toMatchObject({ quality: 0.95, reachedTarget: true, tries: 1 })
  })

  it('reports the smallest try when even the lowest quality is too big', async () => {
    const found = await searchQuality(fakeEncoder(), { targetBytes: 5 })
    expect(found).toMatchObject({ quality: 0.05, reachedTarget: false, tries: 2 })
  })

  it('stops when aborted', async () => {
    const controller = new AbortController()
    const encode = async (quality: number) => {
      controller.abort()
      return fakeEncoder()(quality)
    }
    await expect(searchQuality(encode, { targetBytes: 10, signal: controller.signal })).rejects.toThrow()
  })

  it('reports each try', async () => {
    const tries: number[] = []
    await searchQuality(fakeEncoder(), { targetBytes: 4000, onTry: ({ size }) => tries.push(size) })
    expect(tries.length).toBeGreaterThan(3)
  })
})

describe('resolveCompressOptions', () => {
  it('defaults to the balanced preset', () => {
    expect(resolveCompressOptions({})).toMatchObject({
      mode: 'quality',
      quality: COMPRESS_PRESETS.balanced,
      format: 'same',
    })
  })

  it('takes presets, percents and fractions', () => {
    expect(resolveCompressOptions({ quality: 'small' }).quality).toBe(0.6)
    expect(resolveCompressOptions({ quality: 70 }).quality).toBe(0.7)
    expect(resolveCompressOptions({ quality: 0.5 }).quality).toBe(0.5)
  })

  it('needs a sensible target size', () => {
    expect(resolveCompressOptions({ mode: 'target-size', targetBytes: 100_000 }).targetBytes).toBe(100_000)
    expect(() => resolveCompressOptions({ mode: 'target-size' })).toThrow(/at least 1 KB/)
    expect(() => resolveCompressOptions({ mode: 'target-size', targetBytes: 10 })).toThrow(/at least 1 KB/)
    expect(() => resolveCompressOptions({ background: 'blue' })).toThrow(/#ffffff/)
    expect(() => resolveCompressOptions({ maxSide: -1 })).toThrow(/at least 1/)
  })
})

describe('outputFormatFor', () => {
  it('keeps the format, or maps unusual ones to a good default', () => {
    expect(outputFormatFor('jpeg', 'same')).toBe('jpeg')
    expect(outputFormatFor('heic', 'same')).toBe('jpeg')
    expect(outputFormatFor('svg', 'same')).toBe('png')
    expect(outputFormatFor('png', 'webp')).toBe('webp')
  })

  it('will not silently flatten a GIF', () => {
    expect(() => outputFormatFor('gif', 'same')).toThrow(/animated/)
    expect(outputFormatFor('gif', 'png')).toBe('png')
  })
})

describe('helpers', () => {
  it('calculates savings', () => {
    expect(savedFraction(1000, 250)).toBe(0.75)
    expect(savedFraction(1000, 1200)).toBeCloseTo(-0.2)
    expect(savedFraction(0, 5)).toBe(0)
  })

  it('names compressed files', () => {
    expect(compressedName('photo.PNG', 'webp')).toBe('photo-compressed.webp')
  })
})
