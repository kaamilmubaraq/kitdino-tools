import { FRAMES_MAX, frameName, GIF_MAX_SECONDS, gifDelayMs, planFrames, planGif } from './index'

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

describe('planFrames', () => {
  it('takes one picture at the start by default', () => {
    const plan = planFrames({ start: 12 }, video)
    expect(plan.timestamps).toEqual([12])
    expect(plan).toMatchObject({ width: 1920, height: 1080 })
  })

  it('spreads several pictures evenly, first and last included', () => {
    const plan = planFrames({ start: 0, end: 10, count: 5 }, video)
    expect(plan.timestamps).toEqual([0, 2.5, 5, 7.5, 10])
  })

  it('takes a picture every few seconds', () => {
    const plan = planFrames({ start: 0, end: 10, everySeconds: 4 }, video)
    expect(plan.timestamps).toEqual([0, 4, 8])
  })

  it('stays inside the video and below its full width', () => {
    const plan = planFrames({ start: 0, count: 3, width: 4000 }, video)
    expect(Math.max(...plan.timestamps)).toBeLessThan(60)
    expect(plan.width).toBe(1920)
    expect(planFrames({ width: 640 }, video)).toMatchObject({ width: 640, height: 360 })
  })

  it('rejects bad input with a clear message', () => {
    expect(() => planFrames({ count: 0 }, video)).toThrow('at least one')
    expect(() => planFrames({ count: FRAMES_MAX + 1 }, video)).toThrow('more than')
    expect(() => planFrames({ everySeconds: 0.01 }, video)).toThrow('every 0.1')
    expect(() => planFrames({ everySeconds: 0.1, start: 0, end: 50 }, video)).toThrow('more than')
    expect(() => planFrames({ start: 70 }, video)).toThrow('after the end')
    expect(() => planFrames({ width: 4 }, video)).toThrow('16 pixels')
  })
})

describe('frameName', () => {
  it('numbers pictures so they sort', () => {
    expect(frameName('clip', 6, 120)).toBe('clip-frame-007')
    expect(frameName('clip', 0, 1500)).toBe('clip-frame-0001')
  })
})
