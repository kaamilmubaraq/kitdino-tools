import { correctBitrate, fitLongestSide, fitShortestSide, planTargetSize, totalBitrateFor } from './bitrate'

describe('totalBitrateFor', () => {
  it('leaves a margin below the target', () => {
    // 10 MB over 80 s is exactly 1 Mbit/s before the margin.
    const bits = totalBitrateFor(10_000_000, 80)
    expect(bits).toBeLessThan(1_000_000)
    expect(bits).toBeGreaterThan(900_000)
  })

  it('never divides by zero', () => {
    expect(Number.isFinite(totalBitrateFor(1_000_000, 0))).toBe(true)
  })
})

describe('fit sizes', () => {
  it('keeps the shape, never enlarges and stays even', () => {
    expect(fitShortestSide(1920, 1080, 720)).toEqual({ width: 1280, height: 720 })
    expect(fitShortestSide(1080, 1920, 720)).toEqual({ width: 720, height: 1280 })
    expect(fitShortestSide(640, 360, 720)).toEqual({ width: 640, height: 360 })
    expect(fitLongestSide(1001, 563, 500)).toEqual({ width: 500, height: 282 })
  })
})

describe('planTargetSize', () => {
  const clip = { duration: 60, width: 1920, height: 1080, frameRate: 30, hasAudio: true }

  it('keeps full size when the budget is generous', () => {
    const plan = planTargetSize({ ...clip, targetBytes: 50_000_000 })
    expect(plan).toMatchObject({ width: 1920, height: 1080, feasible: true })
    expect(plan.audioBitrate).toBe(128_000)
    expect(plan.videoBitrate + plan.audioBitrate).toBeLessThan((50_000_000 * 8) / 60)
  })

  it('shrinks the picture when the budget is tight', () => {
    const plan = planTargetSize({ ...clip, targetBytes: 10_000_000 })
    expect(plan.width).toBeLessThan(1920)
    expect(plan.width % 2).toBe(0)
    expect(plan.height % 2).toBe(0)
    expect(plan.width / plan.height).toBeCloseTo(16 / 9, 1)
    expect(plan.feasible).toBe(true)
  })

  it('has no audio bitrate for a silent clip', () => {
    expect(planTargetSize({ ...clip, hasAudio: false, targetBytes: 20_000_000 }).audioBitrate).toBe(0)
  })

  it('says so when the target cannot be met', () => {
    const plan = planTargetSize({ ...clip, duration: 3600, targetBytes: 1_000_000 })
    expect(plan.feasible).toBe(false)
    expect(Math.min(plan.width, plan.height)).toBeGreaterThanOrEqual(144)
  })
})

describe('correctBitrate', () => {
  it('aims lower when the first try was too big', () => {
    expect(correctBitrate(1_000_000, 10_000_000, 12_000_000)).toBeLessThan(1_000_000 * (10 / 12))
  })

  it('has a floor', () => {
    expect(correctBitrate(20_000, 1, 1_000_000_000)).toBe(10_000)
  })
})
