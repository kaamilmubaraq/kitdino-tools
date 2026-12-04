import {
  editFormatFor,
  normalizeAngle,
  PASSPORT_PRESETS,
  parseRatio,
  passportPixels,
  planCrop,
  planResize,
  planTransform,
  RESIZE_PRESETS,
} from './index'

const photo = { width: 4000, height: 3000 }

describe('planResize', () => {
  it('keeps the ratio from a width or a height alone', () => {
    expect(planResize(photo, { width: 1000 }).size).toEqual({ width: 1000, height: 750 })
    expect(planResize(photo, { height: 600 }).size).toEqual({ width: 800, height: 600 })
  })

  it('scales by percent', () => {
    expect(planResize(photo, { percent: 50 }).size).toEqual({ width: 2000, height: 1500 })
    expect(planResize(photo, { percent: 200, allowUpscale: false }).size).toEqual(photo)
  })

  it('fits inside, covers (with a crop) or stretches when both sides are given', () => {
    expect(planResize(photo, { width: 1000, height: 1000 }).size).toEqual({ width: 1000, height: 750 })
    const cover = planResize(photo, { width: 1000, height: 1000, fit: 'cover' })
    expect(cover.size).toEqual({ width: 1000, height: 1000 })
    expect(cover.crop).toEqual({ x: 500, y: 0, width: 3000, height: 3000 })
    expect(planResize(photo, { width: 500, height: 100, fit: 'stretch' }).size).toEqual({
      width: 500,
      height: 100,
    })
  })

  it('uses a preset (covering by default) and does not upscale when told not to', () => {
    const story = planResize(photo, { preset: 'story' })
    expect(story.size).toEqual({ width: 1080, height: 1920 })
    expect(story.crop).toBeDefined()
    const small = planResize({ width: 540, height: 540 }, { preset: 'instagram-square', allowUpscale: false })
    expect(small.size).toEqual({ width: 540, height: 540 })
    expect(RESIZE_PRESETS.every((preset) => preset.width > 0 && preset.height > 0)).toBe(true)
  })

  it('rejects empty, negative and unknown requests', () => {
    expect(() => planResize(photo, {})).toThrow(/Enter a width/)
    expect(() => planResize(photo, { width: -5 })).toThrow(/more than zero/)
    expect(() => planResize(photo, { percent: 5000 })).toThrow(/too much/)
    expect(() => planResize(photo, { preset: 'nope' })).toThrow(/size preset/)
  })

  it('never returns less than one pixel', () => {
    expect(planResize({ width: 10, height: 1000 }, { width: 1 }).size).toEqual({ width: 1, height: 100 })
    expect(planResize({ width: 3, height: 3 }, { percent: 1 }).size).toEqual({ width: 1, height: 1 })
  })
})

describe('planCrop', () => {
  it('clamps an exact area', () => {
    expect(planCrop(photo, { rect: { x: 3900, y: 10, width: 500, height: 100 } }).rect).toEqual({
      x: 3900,
      y: 10,
      width: 100,
      height: 100,
    })
  })

  it('crops to a ratio, centred', () => {
    expect(planCrop(photo, { ratio: '1:1' }).rect).toEqual({ x: 500, y: 0, width: 3000, height: 3000 })
    expect(planCrop(photo, { ratio: 2 }).rect).toEqual({ x: 0, y: 500, width: 4000, height: 2000 })
  })

  it('slides the crop along the side with spare room', () => {
    expect(planCrop(photo, { ratio: '1:1', position: 0 }).rect).toEqual({
      x: 0,
      y: 0,
      width: 3000,
      height: 3000,
    })
    expect(planCrop(photo, { ratio: '1:1', position: 1 }).rect).toEqual({
      x: 1000,
      y: 0,
      width: 3000,
      height: 3000,
    })
    expect(planCrop(photo, { ratio: 2, position: 1 }).rect).toEqual({
      x: 0,
      y: 1000,
      width: 4000,
      height: 2000,
    })
    expect(planCrop(photo, { ratio: '1:1', position: 9 }).rect.x).toBe(1000)
  })

  it('crops to a passport size and can scale to print pixels', () => {
    const plan = planCrop(photo, { passport: 'uk', passportDpi: 300 })
    expect(plan.rect.width / plan.rect.height).toBeCloseTo(35 / 45, 1)
    expect(plan.size).toEqual({ width: 413, height: 531 })
    expect(passportPixels(PASSPORT_PRESETS.find((preset) => preset.id === 'us')!, 300)).toEqual({
      width: 602,
      height: 602,
    })
  })

  it('rejects bad areas and ratios', () => {
    expect(() => planCrop(photo, {})).toThrow(/area or a ratio/)
    expect(() => planCrop(photo, { rect: { x: 5000, y: 0, width: 10, height: 10 } })).toThrow(/outside/)
    expect(() => planCrop(photo, { rect: { x: 0, y: 0, width: 0, height: 10 } })).toThrow(/Choose an area/)
    expect(() => planCrop(photo, { passport: 'mars' })).toThrow(/passport size/)
    expect(() => planCrop(photo, { ratio: 'wide' })).toThrow(/like 16:9/)
  })

  it('parses ratios', () => {
    expect(parseRatio('16:9')).toBeCloseTo(1.7778, 3)
    expect(parseRatio(' 3 / 2 ')).toBe(1.5)
    expect(parseRatio(0.5)).toBe(0.5)
    expect(() => parseRatio('0:5')).toThrow()
  })
})

describe('planTransform', () => {
  it('swaps the size for a quarter turn and flags tilted corners', () => {
    expect(planTransform(photo, { rotate: 90 })).toMatchObject({
      size: { width: 3000, height: 4000 },
      hasCorners: false,
    })
    expect(planTransform(photo, { rotate: -90 })).toMatchObject({ angle: 270 })
    expect(planTransform({ width: 100, height: 100 }, { rotate: 45 }).hasCorners).toBe(true)
    expect(planTransform(photo, { flipX: true })).toMatchObject({ angle: 0, flipX: true, size: photo })
  })

  it('needs something to do and a real number', () => {
    expect(() => planTransform(photo, {})).toThrow(/rotation or a flip/)
    expect(() => planTransform(photo, { rotate: 360 })).toThrow(/rotation or a flip/)
    expect(() => planTransform(photo, { rotate: Number.NaN })).toThrow(/degrees/)
    expect(normalizeAngle(-450)).toBe(270)
  })
})

describe('editFormatFor', () => {
  it('keeps writable formats and maps the rest', () => {
    expect(editFormatFor('webp')).toBe('webp')
    expect(editFormatFor('heic')).toBe('jpeg')
    expect(editFormatFor('gif')).toBe('png')
    expect(editFormatFor(undefined)).toBe('png')
    expect(editFormatFor('jpeg', 'avif')).toBe('avif')
  })
})
