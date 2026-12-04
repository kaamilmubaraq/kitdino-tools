import { createPomodoro, nextPhase, pause, remaining, reset, restartPhase, skip, start, tick } from './index'

const MIN = 60_000

describe('pomodoro', () => {
  it('starts idle with a full focus session', () => {
    const state = createPomodoro()
    expect(state).toMatchObject({ phase: 'focus', status: 'idle', remainingMs: 25 * MIN, completedFocus: 0 })
    expect(remaining(state, 123)).toBe(25 * MIN)
  })

  it('counts down while running and keeps the time when paused', () => {
    const running = start(createPomodoro(), 1000)
    expect(remaining(running, 1000 + 10 * MIN)).toBe(15 * MIN)
    const paused = pause(running, 1000 + 10 * MIN)
    expect(paused).toMatchObject({ status: 'paused', remainingMs: 15 * MIN, endsAt: null })
    expect(remaining(paused, 99 * MIN)).toBe(15 * MIN)
    expect(remaining(start(paused, 50 * MIN), 55 * MIN)).toBe(10 * MIN)
  })

  it('does nothing for a repeated start or pause', () => {
    const running = start(createPomodoro(), 0)
    expect(start(running, 5000)).toBe(running)
    const idle = createPomodoro()
    expect(pause(idle, 0)).toBe(idle)
  })

  it('moves to a short break when focus ends and waits for the next start', () => {
    const { state, events } = tick(start(createPomodoro(), 0), 25 * MIN)
    expect(events).toEqual([{ type: 'phase-complete', phase: 'focus', next: 'short-break' }])
    expect(state).toMatchObject({
      phase: 'short-break',
      status: 'idle',
      completedFocus: 1,
      remainingMs: 5 * MIN,
    })
  })

  it('does not move early', () => {
    expect(tick(start(createPomodoro(), 0), 25 * MIN - 1).events).toEqual([])
  })

  it('gives a long break after the fourth focus session', () => {
    expect(nextPhase('focus', 3, createPomodoro().settings)).toBe('short-break')
    expect(nextPhase('focus', 4, createPomodoro().settings)).toBe('long-break')
    expect(nextPhase('long-break', 4, createPomodoro().settings)).toBe('focus')
  })

  it('runs several phases in one tick with auto start, without drifting', () => {
    let state = start(createPomodoro({ autoStart: true, focusMinutes: 1, shortBreakMinutes: 1 }), 0)
    const result = tick(state, 3 * MIN + 500)
    state = result.state
    expect(result.events.map((event) => event.phase)).toEqual(['focus', 'short-break', 'focus'])
    expect(state).toMatchObject({
      phase: 'short-break',
      status: 'running',
      completedFocus: 2,
      endsAt: 4 * MIN,
    })
  })

  it('skips, restarts and resets', () => {
    const running = start(createPomodoro(), 0)
    expect(skip(running, 10_000)).toMatchObject({
      phase: 'short-break',
      status: 'running',
      completedFocus: 0,
      endsAt: 10_000 + 5 * MIN,
    })
    expect(skip(createPomodoro(), 0)).toMatchObject({ phase: 'short-break', status: 'idle' })
    expect(restartPhase(pause(running, 10 * MIN)).remainingMs).toBe(25 * MIN)
    const done = tick(running, 25 * MIN).state
    expect(reset(done)).toEqual(createPomodoro())
  })
})
