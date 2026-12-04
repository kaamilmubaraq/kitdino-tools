import { applyFades, fadeGain, fitFades, resolveAudioRange } from './index'

describe('fadeGain', () => {
  it('ramps up at the start and down at the end', () => {
    expect(fadeGain(0, 10, 2, 2)).toBe(0)
    expect(fadeGain(1, 10, 2, 2)).toBe(0.5)
    expect(fadeGain(5, 10, 2, 2)).toBe(1)
    expect(fadeGain(9, 10, 2, 2)).toBe(0.5)
    expect(fadeGain(10, 10, 2, 2)).toBe(0)
  })

  it('does nothing without fades', () => {
    expect(fadeGain(0, 10, 0, 0)).toBe(1)
    expect(fadeGain(10, 10, 0, 0)).toBe(1)
  })

  it('stays between 0 and 1 outside the clip', () => {
    expect(fadeGain(-3, 10, 2, 2)).toBe(0)
    expect(fadeGain(14, 10, 2, 2)).toBe(0)
  })
})

describe('fitFades', () => {
  it('leaves fades that fit', () => {
    expect(fitFades(10, 2, 3)).toEqual({ fadeIn: 2, fadeOut: 3 })
  })

  it('shrinks fades that are longer than the clip, in proportion', () => {
    expect(fitFades(4, 4, 4)).toEqual({ fadeIn: 2, fadeOut: 2 })
  })

  it('rejects negative fades', () => {
    expect(() => fitFades(10, -1, 0)).toThrow('0 or more')
  })
})

describe('applyFades', () => {
  it('fades every channel in place', () => {
    const left = new Float32Array(10).fill(1)
    const right = new Float32Array(10).fill(-1)
    applyFades([left, right], 10, 0, 1, 0.5, 0.5)
    expect(left[0]).toBe(0)
    expect(left[2]).toBeCloseTo(0.4, 5)
    expect(left[5]).toBe(1)
    expect(left[9]).toBeCloseTo(0.2, 5)
    expect(right[2]).toBeCloseTo(-0.4, 5)
  })

  it('respects where the first sample sits in the clip', () => {
    const plane = new Float32Array(5).fill(1)
    applyFades([plane], 10, 0.5, 1, 0.5, 0)
    expect(plane[0]).toBe(1)
  })
})

describe('resolveAudioRange', () => {
  it('uses the whole sound by default', () => {
    expect(resolveAudioRange({}, 30)).toEqual({ start: 0, end: 30 })
  })

  it('throws a friendly error for a reversed range', () => {
    expect(() => resolveAudioRange({ start: 9, end: 2 }, 30)).toThrow('after the start')
  })
})
