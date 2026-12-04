import { formatClock } from '../shared'
import { createStopwatch, elapsed, lap, lapExtremes, reset, start, stop } from './index'

describe('stopwatch', () => {
  it('counts while running and keeps the total when stopped', () => {
    const running = start(createStopwatch(), 1000)
    expect(elapsed(running, 4500)).toBe(3500)
    const stopped = stop(running, 4500)
    expect(elapsed(stopped, 99_999)).toBe(3500)
    expect(elapsed(start(stopped, 10_000), 12_000)).toBe(5500)
  })

  it('records laps with split and total times, and ignores laps while stopped', () => {
    let state = start(createStopwatch(), 0)
    state = lap(state, 30_000)
    state = lap(state, 75_000)
    expect(state.laps).toEqual([
      { number: 1, lapMs: 30_000, totalMs: 30_000 },
      { number: 2, lapMs: 45_000, totalMs: 75_000 },
    ])
    expect(lap(stop(state, 80_000), 90_000).laps).toHaveLength(2)
    expect(lapExtremes(state.laps)).toMatchObject({ fastest: { number: 1 }, slowest: { number: 2 } })
    expect(lapExtremes(state.laps.slice(0, 1))).toBeUndefined()
  })

  it('resets and ignores repeated start and stop', () => {
    const running = start(createStopwatch(), 0)
    expect(start(running, 500)).toBe(running)
    expect(stop(createStopwatch(), 0)).toEqual(createStopwatch())
    expect(reset()).toEqual(createStopwatch())
  })
})

describe('formatClock', () => {
  it('formats minutes, hours and tenths', () => {
    expect(formatClock(65_000)).toBe('01:05')
    expect(formatClock(3_725_000)).toBe('1:02:05')
    expect(formatClock(1234, { showTenths: true })).toBe('00:01.2')
    expect(formatClock(-5)).toBe('00:00')
  })
})
