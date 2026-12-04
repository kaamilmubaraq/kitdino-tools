/**
 * Pomodoro timer as a pure state machine. Every function takes `now` (milliseconds) and returns a new
 * state, so the page can drive it from a timer, a Web Worker or a test. Because it stores the moment a
 * phase ends instead of counting ticks, it stays right when the browser tab is throttled in the background.
 */

export type Phase = 'focus' | 'short-break' | 'long-break'
export type Status = 'idle' | 'running' | 'paused'

export interface PomodoroSettings {
  /** Default 25. */
  focusMinutes: number
  /** Default 5. */
  shortBreakMinutes: number
  /** Default 15. */
  longBreakMinutes: number
  /** Focus sessions before a long break. Default 4. */
  sessionsBeforeLongBreak: number
  /** Start the next phase by itself. Default false. */
  autoStart: boolean
}

export const DEFAULT_SETTINGS: PomodoroSettings = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  sessionsBeforeLongBreak: 4,
  autoStart: false,
}

export interface PomodoroState {
  settings: PomodoroSettings
  phase: Phase
  status: Status
  /** Focus sessions finished so far. */
  completedFocus: number
  /** Time left in this phase when not running. */
  remainingMs: number
  /** Moment this phase ends, only while running. */
  endsAt: number | null
}

export type PomodoroEvent = { type: 'phase-complete'; phase: Phase; next: Phase }

const phaseMs = (settings: PomodoroSettings, phase: Phase): number =>
  60_000 *
  (phase === 'focus'
    ? settings.focusMinutes
    : phase === 'short-break'
      ? settings.shortBreakMinutes
      : settings.longBreakMinutes)

/** A fresh timer waiting to start the first focus session. Settings you leave out use the defaults. */
export const createPomodoro = (settings: Partial<PomodoroSettings> = {}): PomodoroState => {
  const merged = { ...DEFAULT_SETTINGS, ...settings }
  return {
    settings: merged,
    phase: 'focus',
    status: 'idle',
    completedFocus: 0,
    remainingMs: phaseMs(merged, 'focus'),
    endsAt: null,
  }
}

/** Starts or resumes the current phase. */
export const start = (state: PomodoroState, now: number): PomodoroState =>
  state.status === 'running' ? state : { ...state, status: 'running', endsAt: now + state.remainingMs }

/** Pauses and keeps the time that is left. */
export const pause = (state: PomodoroState, now: number): PomodoroState =>
  state.status !== 'running'
    ? state
    : { ...state, status: 'paused', remainingMs: remaining(state, now), endsAt: null }

/** Milliseconds left in the current phase. */
export const remaining = (state: PomodoroState, now: number): number =>
  state.status === 'running' && state.endsAt !== null ? Math.max(0, state.endsAt - now) : state.remainingMs

/** The phase that follows `phase`, given how many focus sessions are done after it. */
export const nextPhase = (phase: Phase, completedFocus: number, settings: PomodoroSettings): Phase =>
  phase !== 'focus'
    ? 'focus'
    : completedFocus > 0 && completedFocus % settings.sessionsBeforeLongBreak === 0
      ? 'long-break'
      : 'short-break'

const enter = (
  state: PomodoroState,
  phase: Phase,
  completedFocus: number,
  startAt: number | null,
): PomodoroState => {
  const duration = phaseMs(state.settings, phase)
  return {
    ...state,
    phase,
    completedFocus,
    status: startAt === null ? 'idle' : 'running',
    remainingMs: duration,
    endsAt: startAt === null ? null : startAt + duration,
  }
}

/** Moves to the next phase right now without counting a focus session that was not finished. */
export const skip = (state: PomodoroState, now: number): PomodoroState =>
  enter(
    state,
    nextPhase(state.phase, state.completedFocus, state.settings),
    state.completedFocus,
    state.status === 'running' ? now : null,
  )

/** Back to the start of the first focus session, keeping the settings. */
export const reset = (state: PomodoroState): PomodoroState => createPomodoro(state.settings)

/** Restarts the current phase from its full length. */
export const restartPhase = (state: PomodoroState): PomodoroState =>
  enter(state, state.phase, state.completedFocus, null)

/**
 * Call regularly (once a second is plenty). When the phase has ended it moves on and reports
 * `phase-complete` so the page can play a sound. With auto start, several phases can pass in one call
 * if the tab slept, and each one is reported.
 */
export const tick = (
  state: PomodoroState,
  now: number,
): { state: PomodoroState; events: PomodoroEvent[] } => {
  const events: PomodoroEvent[] = []
  let current = state
  while (current.status === 'running' && current.endsAt !== null && now >= current.endsAt) {
    const finishedAt = current.endsAt
    const completedFocus = current.phase === 'focus' ? current.completedFocus + 1 : current.completedFocus
    const next = nextPhase(current.phase, completedFocus, current.settings)
    events.push({ type: 'phase-complete', phase: current.phase, next })
    current = enter(current, next, completedFocus, current.settings.autoStart ? finishedAt : null)
  }
  return { state: current, events }
}
