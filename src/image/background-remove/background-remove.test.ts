import {
  applyMaskToRgba,
  BACKGROUND_MODELS,
  boxBlur,
  checkBackground,
  checkFormat,
  compositeOver,
  coverRect,
  cutoutName,
  defaultModelFor,
  downloadMegabytes,
  edgeRadius,
  MODEL_KEYS,
  nextFallback,
  outputToMask,
  planBlur,
  planModelInput,
  rankFilter,
  refineMask,
  resizeMask,
  rgbaToPlanar,
  sharpenMask,
} from './index'

const ALLOWED_LICENCES = ['MIT', 'Apache-2.0', 'BSD-3-Clause', 'BSD-2-Clause']

describe('model catalogue', () => {
  it('only lists permissive weights, never RMBG or IMG.LY', () => {
    for (const key of MODEL_KEYS) {
      const model = BACKGROUND_MODELS[key]
      expect(ALLOWED_LICENCES, key).toContain(model.licence)
      expect(model.repo.toLowerCase(), key).not.toMatch(/rmbg|bria|imgly/)
    }
  })

  it('picks the big model when WebGPU is there and the small one otherwise', () => {
    expect(defaultModelFor('webgpu')).toBe('birefnet-lite')
    expect(defaultModelFor('wasm')).toBe('modnet')
  })

  it('steps down from the big model to the small one, then to the processor, then stops', () => {
    expect(nextFallback('birefnet-lite', 'webgpu')).toEqual({ model: 'modnet', device: 'webgpu' })
    expect(nextFallback('birefnet-lite', 'wasm')).toEqual({ model: 'modnet', device: 'wasm' })
    expect(nextFallback('modnet', 'webgpu')).toEqual({ model: 'modnet', device: 'wasm' })
    expect(nextFallback('modnet', 'wasm')).toBeUndefined()
  })

  it('reports the first download size per device', () => {
    expect(downloadMegabytes('modnet', 'wasm')).toBe(26)
    expect(downloadMegabytes('birefnet-lite', 'webgpu')).toBeLessThan(
      downloadMegabytes('birefnet-lite', 'wasm'),
    )
  })

  it('plans the network input size', () => {
    expect(planModelInput(BACKGROUND_MODELS['birefnet-lite'], 4000, 3000)).toEqual({
      width: 1024,
      height: 1024,
    })
    // Shortest side 512, both sides a multiple of 32.
    expect(planModelInput(BACKGROUND_MODELS.modnet, 1000, 500)).toEqual({ width: 1024, height: 512 })
    expect(planModelInput(BACKGROUND_MODELS.modnet, 3000, 3000)).toEqual({ width: 512, height: 512 })
    // Very long pictures stay under the longest side.
    const long = planModelInput(BACKGROUND_MODELS.modnet, 10000, 500)
    expect(Math.max(long.width, long.height)).toBeLessThanOrEqual(1280)
    expect(long.width % 32).toBe(0)
    expect(long.height % 32).toBe(0)
  })
})

describe('network input and output', () => {
  it('lays pixels out as normalised planes', () => {
    // Two pixels: red and white.
    const rgba = new Uint8Array([255, 0, 0, 255, 255, 255, 255, 255])
    const planar = rgbaToPlanar(rgba, 2, 1, [0.5, 0.5, 0.5], [0.5, 0.5, 0.5])
    expect([...planar]).toEqual([1, 1, -1, 1, -1, 1])
  })

  it('turns logits into a mask with a sigmoid and clamps plain probabilities', () => {
    expect([...outputToMask([-20, 0, 20], true)]).toEqual([0, 128, 255])
    expect([...outputToMask([-0.5, 0.5, 2], false)]).toEqual([0, 128, 255])
  })
})

describe('resizeMask', () => {
  it('returns the same mask for the same size', () => {
    const mask = new Uint8Array([1, 2, 3, 4])
    expect(resizeMask(mask, 2, 2, 2, 2)).toBe(mask)
  })

  it('keeps a flat mask flat', () => {
    expect([...resizeMask(new Uint8Array(4).fill(200), 2, 2, 5, 3)]).toEqual(new Array(15).fill(200))
  })

  it('smooths between pixels when enlarging', () => {
    const out = resizeMask(new Uint8Array([0, 255]), 2, 1, 4, 1)
    expect(out[0]).toBe(0)
    expect(out[3]).toBe(255)
    expect(out[1]!).toBeGreaterThan(0)
    expect(out[2]!).toBeLessThan(255)
    expect(out[1]!).toBeLessThan(out[2]!)
  })

  it('halves a picture', () => {
    const out = resizeMask(new Uint8Array([0, 0, 255, 255]), 4, 1, 2, 1)
    expect(out.length).toBe(2)
    expect(out[0]!).toBeLessThan(out[1]!)
  })
})

describe('boxBlur', () => {
  it('does nothing at radius 0 and never changes a flat area', () => {
    const flat = new Uint8Array(25).fill(90)
    expect([...boxBlur(flat, 5, 5, 0)]).toEqual([...flat])
    expect([...boxBlur(flat, 5, 5, 2)]).toEqual([...flat])
  })

  it('spreads a single bright pixel and keeps its total', () => {
    const data = new Uint8Array(81)
    data[40] = 255 // centre of 9 x 9
    const out = boxBlur(data, 9, 9, 1)
    expect(out[40]).toBe(28) // 255 / 9
    expect(out[41]).toBe(28)
    expect(out[0]).toBe(0)
  })

  it('blurs each channel on its own', () => {
    // 3 x 1 RGBA: left red, middle black, right red.
    const rgba = new Uint8Array([255, 0, 0, 255, 0, 0, 0, 255, 255, 0, 0, 255])
    const out = boxBlur(rgba, 3, 1, 1, 4)
    expect(out[1]).toBe(0) // green stays 0
    expect(out[3]).toBe(255) // alpha stays 255
    expect(out[4]).toBe(170) // middle red: (255 + 0 + 255) / 3
  })

  it('does not change its input', () => {
    const data = new Uint8Array([0, 255, 0])
    boxBlur(data, 3, 1, 1)
    expect([...data]).toEqual([0, 255, 0])
  })
})

describe('rankFilter', () => {
  const dot = () => {
    const mask = new Uint8Array(25)
    mask[12] = 255
    return mask
  }

  it('grows the subject with max', () => {
    const out = rankFilter(dot(), 5, 5, 1, 'max')
    expect(out.filter((v) => v === 255).length).toBe(9)
  })

  it('shrinks the subject with min', () => {
    const full = new Uint8Array(25).fill(255)
    const out = rankFilter(full, 5, 5, 1, 'min')
    // Edges are not eaten by the picture border: only pixels next to a lower value shrink.
    expect(out.every((v) => v === 255)).toBe(true)
    const block = new Uint8Array(25)
    for (const at of [6, 7, 8, 11, 12, 13, 16, 17, 18]) block[at] = 255
    expect(rankFilter(block, 5, 5, 1, 'min').filter((v) => v === 255).length).toBe(1)
  })
})

describe('refineMask', () => {
  // A 100 px picture: slider values of 10 are 1 pixel.
  const block = () => {
    const width = 100
    const mask = new Uint8Array(width * width)
    for (let y = 30; y < 70; y++) for (let x = 30; x < 70; x++) mask[y * width + x] = 255
    return { mask, width }
  }

  it('sharpens haze away and keeps solid areas', () => {
    const out = sharpenMask(new Uint8Array([10, 128, 250]), 2.2)
    expect(out[0]).toBe(0)
    expect(out[1]).toBe(129)
    expect(out[2]).toBe(255)
  })

  it('shifts the edge in and out', () => {
    const { mask, width } = block()
    const count = (m: Uint8Array) => m.filter((v) => v === 255).length
    const base = count(mask)
    expect(count(refineMask(mask, width, width, { shift: -10, clean: false }))).toBeGreaterThan(base)
    expect(count(refineMask(mask, width, width, { shift: 10, clean: false }))).toBeLessThan(base)
  })

  it('feathers the edge into in-between values and leaves it alone at 0', () => {
    const { mask, width } = block()
    const out = refineMask(mask, width, width, { feather: 20, clean: false })
    expect(out.some((v) => v > 0 && v < 255)).toBe(true)
    expect(refineMask(mask, width, width, { clean: false })).toEqual(mask)
  })

  it('scales radii with the picture and clamps the sliders', () => {
    expect(edgeRadius(0, 1000, 800)).toBe(0)
    expect(edgeRadius(4, 1000, 800)).toBe(4)
    expect(edgeRadius(4, 3000, 2000)).toBe(12)
    expect(edgeRadius(-4, 3000, 2000)).toBe(-12)
  })
})

describe('compositing', () => {
  it('writes the mask into alpha, multiplying what is there', () => {
    const rgba = new Uint8ClampedArray([10, 20, 30, 255, 10, 20, 30, 128])
    applyMaskToRgba(rgba, new Uint8Array([0, 255]))
    expect([...rgba]).toEqual([10, 20, 30, 0, 10, 20, 30, 128])
    const half = new Uint8ClampedArray([1, 2, 3, 255])
    applyMaskToRgba(half, new Uint8Array([128]))
    expect(half[3]).toBe(128)
  })

  it('draws a subject over a colour', () => {
    const top = new Uint8ClampedArray([255, 0, 0, 255, 255, 0, 0, 0, 255, 0, 0, 128])
    const bottom = new Uint8ClampedArray([0, 0, 255, 255, 0, 0, 255, 255, 0, 0, 255, 255])
    const out = compositeOver(top, bottom)
    expect([...out.slice(0, 4)]).toEqual([255, 0, 0, 255]) // opaque subject wins
    expect([...out.slice(4, 8)]).toEqual([0, 0, 255, 255]) // clear subject shows the background
    expect(out[8]).toBe(128) // half-way red over blue
    expect(out[10]).toBe(127)
    expect(out[11]).toBe(255)
  })

  it('keeps transparency when both are see-through', () => {
    const out = compositeOver(new Uint8ClampedArray([9, 9, 9, 0]), new Uint8ClampedArray([5, 5, 5, 0]))
    expect([...out]).toEqual([0, 0, 0, 0])
  })

  it('covers a box with an uploaded picture without stretching it', () => {
    expect(coverRect({ width: 400, height: 200 }, { width: 100, height: 100 })).toEqual({
      x: 100,
      y: 0,
      width: 200,
      height: 200,
    })
    expect(coverRect({ width: 100, height: 100 }, { width: 100, height: 100 })).toEqual({
      x: 0,
      y: 0,
      width: 100,
      height: 100,
    })
  })

  it('does a big blur on a small copy', () => {
    expect(planBlur({ width: 4000, height: 2000 }, 100)).toEqual({
      small: { width: 480, height: 240 },
      radius: 24,
    })
    expect(planBlur({ width: 300, height: 200 }, 1).small).toEqual({ width: 300, height: 200 })
    expect(planBlur({ width: 300, height: 200 }, 1).radius).toBe(1)
  })
})

describe('options', () => {
  it('defaults the background to transparent and checks colours and strength', () => {
    expect(checkBackground(undefined)).toEqual({ kind: 'transparent' })
    expect(checkBackground({ kind: 'color', color: '#fff' })).toEqual({ kind: 'color', color: '#fff' })
    expect(() => checkBackground({ kind: 'color', color: 'white' })).toThrow(/#ffffff/)
    expect(() => checkBackground({ kind: 'blur', strength: 0 })).toThrow(/between 1 and 100/)
    expect(() => checkBackground({ kind: 'blur', strength: 101 })).toThrow(/between 1 and 100/)
  })

  it('accepts PNG and WebP only', () => {
    expect(checkFormat(undefined)).toBe('png')
    expect(checkFormat('webp')).toBe('webp')
    expect(() => checkFormat('jpeg')).toThrow(/PNG or WebP/)
  })

  it('names the file', () => {
    expect(cutoutName('IMG_0042.HEIC', 'png')).toBe('IMG_0042-no-bg.png')
    expect(cutoutName('cat.jpg', 'webp', { kind: 'color', color: '#fff' })).toBe('cat-new-bg.webp')
    expect(cutoutName('cat.jpg', 'png', { kind: 'transparent' })).toBe('cat-no-bg.png')
  })
})
