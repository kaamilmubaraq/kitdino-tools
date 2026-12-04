import { GIF_MAX_SECONDS, gifDelayMs, planGif } from './index'

const video = { duration: 60, width: 1920, height: 1080 }

describe('gifDelayMs', () => {
  it('rounds to hundredths of a second and never goes below 20 ms', () => {
    expect(gifDelayMs(10)).toBe(100)
    expect(gifDelayMs(15)).toBe(70)
    expect(gifDelayMs(30)).toBe(30)
    expect(gifDelayMs(30)).toBeGreaterThanOrEqual(20)
    expect(gifDelayMs(100)).toBe(20)
  })
})

describe('planGif', () => {
  it('plans frames from the delay so the speed matches the video', () => {
    const plan = planGif({ start: 2, end: 5, fps: 10, width: 480 }, video)
    expect(plan.delay).toBe(100)
    expect(plan.timestamps).toHaveLength(30)
    expect(plan.timestamps[0]).toBe(2)
    expect(plan.timestamps[1]).toBeCloseTo(2.1, 6)
    expect(plan).toMatchObject({ width: 480, height: 270, fps: 10 })
  })

  it('defaults to the first six seconds at 480 wide', () => {
    const plan = planGif({}, video)
    expect(plan.end).toBe(6)
    expect(plan.width).toBe(480)
  })

  it('never makes the GIF wider than the video', () => {
    expect(planGif({ width: 800 }, { ...video, width: 320, height: 180 }).width).toBe(320)
  })

  it('keeps every timestamp inside the video', () => {
    const plan = planGif({ start: 59, end: 99, fps: 10, width: 240 }, video)
    expect(Math.max(...plan.timestamps)).toBeLessThan(60)
  })

  it('rejects bad input with a clear message', () => {
    expect(() => planGif({ fps: 0 }, video)).toThrow('between 1 and 30')
    expect(() => planGif({ width: 4 }, video)).toThrow('16 pixels')
    expect(() => planGif({ start: 70 }, video)).toThrow('after the end')
    expect(() => planGif({ start: 0, end: GIF_MAX_SECONDS + 1 }, video)).toThrow('seconds or less')
    expect(() => planGif({ start: 0, end: 30, fps: 20, width: 800 }, video)).toThrow('too big')
  })
})
