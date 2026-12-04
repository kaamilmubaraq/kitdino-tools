import { ToolError } from '../../shared/errors'
import {
  createTimer,
  decodeCountdown,
  encodeCountdown,
  pauseTimer,
  resetTimer,
  startTimer,
  tickTimer,
  timerRemaining,
  timeUntil,
} from './index'

describe('timeUntil', () => {
  it('breaks the wait into days, hours, minutes and seconds', () => {
    const now = Date.UTC(2026, 0, 1)
    expect(timeUntil(now + ((2 * 24 + 3) * 3600 + 4 * 60 + 5) * 1000, now)).toMatchObject({
      days: 2,
      hours: 3,
      minutes: 4,
      seconds: 5,
      done: false,
    })
  })

  it('stops at zero after the target', () => {
    expect(timeUntil(1000, 5000)).toEqual({
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      done: true,
    })
    expect(timeUntil(new Date(5000), new Date(5000)).done).toBe(true)
  })
})

describe('share links', () => {
  it('round trips a countdown with an unusual label', () => {
    const query = encodeCountdown({ targetMs: 1_798_761_600_000, label: 'New Year & "fun"' })
    expect(decodeCountdown(query)).toEqual({ targetMs: 1_798_761_600_000, label: 'New Year & "fun"' })
    expect(decodeCountdown(`?${query}`)?.targetMs).toBe(1_798_761_600_000)
  })

  it('limits the label and rejects bad links', () => {
    expect(decodeCountdown(encodeCountdown({ targetMs: 1, label: 'x'.repeat(200) }))?.label).toHaveLength(80)
    expect(decodeCountdown('to=abc')).toBeUndefined()
    expect(decodeCountdown('')).toBeUndefined()
    expect(decodeCountdown('to=9e30')).toBeUndefined()
    expect(() => encodeCountdown({ targetMs: Number.NaN, label: '' })).toThrow(ToolError)
  })
})

describe('timer', () => {
  it('runs, pauses, resumes and finishes once', () => {
    const idle = createTimer(60_000)
    const running = startTimer(idle, 0)
    expect(timerRemaining(running, 20_000)).toBe(40_000)
    const paused = pauseTimer(running, 20_000)
    expect(timerRemaining(paused, 90_000)).toBe(40_000)
    const resumed = startTimer(paused, 100_000)
    expect(tickTimer(resumed, 139_999)).toMatchObject({ finished: false })
    const done = tickTimer(resumed, 140_000)
    expect(done).toMatchObject({ finished: true, state: { status: 'done', remainingMs: 0 } })
    expect(tickTimer(done.state, 150_000).finished).toBe(false)
  })

  it('restarts from the full time after finishing and resets', () => {
    const done = tickTimer(startTimer(createTimer(5000), 0), 5000).state
    expect(startTimer(done, 10_000)).toMatchObject({ status: 'running', endsAt: 15_000 })
    expect(resetTimer(done)).toEqual(createTimer(5000))
  })

  it('rejects silly durations', () => {
    expect(() => createTimer(0)).toThrow(ToolError)
    expect(() => createTimer(101 * 3_600_000)).toThrow(ToolError)
  })
})
