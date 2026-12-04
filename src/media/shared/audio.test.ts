import {
  applyGain,
  changeSpeed,
  dbToGain,
  normalizeGain,
  peakOf,
  softLimit,
  speedUpChunk,
  volumeToGain,
} from './audio'

describe('volumeToGain', () => {
  it('turns percent into a multiplier', () => {
    expect(volumeToGain(100)).toBe(1)
    expect(volumeToGain(250)).toBe(2.5)
    expect(volumeToGain(0)).toBe(0)
  })

  it('rejects volumes outside 0 to 300', () => {
    expect(() => volumeToGain(-1)).toThrow('between 0% and 300%')
    expect(() => volumeToGain(301)).toThrow('between 0% and 300%')
    expect(() => volumeToGain(Number.NaN)).toThrow('between 0% and 300%')
  })
})

describe('softLimit', () => {
  it('leaves quiet sound alone and never passes full scale', () => {
    expect(softLimit(0.5)).toBe(0.5)
    expect(softLimit(-0.8)).toBe(-0.8)
    for (const value of [0.9, 1, 2, 10, -3]) expect(Math.abs(softLimit(value))).toBeLessThan(1.0000001)
    expect(softLimit(-3)).toBeLessThan(-0.95)
  })

  it('keeps louder input louder', () => {
    expect(softLimit(1.5)).toBeGreaterThan(softLimit(1))
  })
})

describe('applyGain', () => {
  it('scales every channel in place', () => {
    const left = Float32Array.of(0.1, -0.2)
    const right = Float32Array.of(0.3, 0)
    applyGain([left, right], 2)
    expect([...left]).toEqual([expect.closeTo(0.2, 5), expect.closeTo(-0.4, 5)])
    expect(right[0]).toBeCloseTo(0.6, 5)
  })

  it('does not clip when boosted far', () => {
    const plane = Float32Array.of(0.9, -0.9, 0.5)
    applyGain([plane], 3)
    expect(peakOf([plane])).toBeLessThanOrEqual(1)
    expect(plane[2]).toBeCloseTo(0.95, 1)
  })

  it('leaves the sound untouched at gain 1', () => {
    const plane = Float32Array.of(0.9, -0.95)
    applyGain([plane], 1)
    expect([...plane]).toEqual([expect.closeTo(0.9, 6), expect.closeTo(-0.95, 6)])
  })
})

describe('peakOf and normalizeGain', () => {
  it('finds the loudest sample of any channel', () => {
    expect(peakOf([Float32Array.of(0.1, -0.4), Float32Array.of(0.7, 0)])).toBeCloseTo(0.7, 6)
    expect(peakOf([])).toBe(0)
  })

  it('aims for -1 dB and leaves silence alone', () => {
    expect(normalizeGain(0.5) * 0.5).toBeCloseTo(dbToGain(-1), 6)
    expect(normalizeGain(0)).toBe(1)
  })

  it('turns loud sound down', () => {
    expect(normalizeGain(1)).toBeLessThan(1)
  })
})

describe('changeSpeed', () => {
  const ramp = Float32Array.from({ length: 100 }, (_, i) => i)

  it('plays twice as fast with half the samples, picking values on the line', () => {
    const { plane, startFrame } = changeSpeed(ramp, 2, 0)
    expect(plane).toHaveLength(50)
    expect(startFrame).toBe(0)
    expect(plane[10]).toBeCloseTo(20, 5)
  })

  it('plays half as fast with twice the samples and interpolates', () => {
    const { plane } = changeSpeed(ramp, 0.5, 0)
    expect(plane).toHaveLength(200)
    expect(plane[1]).toBeCloseTo(0.5, 5)
  })

  it('joins chunks with no gap and no overlap', () => {
    const first = changeSpeed(ramp.subarray(0, 40), 1.5, 0)
    const second = changeSpeed(ramp.subarray(40), 1.5, 40)
    expect(first.startFrame + first.plane.length).toBe(second.startFrame)
    expect(first.plane.length + second.plane.length).toBe(changeSpeed(ramp, 1.5, 0).plane.length)
  })
})

describe('speedUpChunk', () => {
  it('moves the timestamp with the speed and keeps the sample rate', () => {
    const chunk = { planes: [new Float32Array(1000), new Float32Array(1000)], sampleRate: 1000, timestamp: 2 }
    const fast = speedUpChunk(chunk, 2)
    expect(fast.sampleRate).toBe(1000)
    expect(fast.timestamp).toBe(1)
    expect(fast.planes.map((plane) => plane.length)).toEqual([500, 500])
  })
})
