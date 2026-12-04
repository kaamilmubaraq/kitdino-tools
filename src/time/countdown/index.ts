/**
 * Countdown to a date, plus a pausable timer as a pure state machine. Times are in milliseconds
 * and every function takes `now`, so the page decides how to tick. Share links carry the target
 * and a label in plain URL parameters; nothing is sent anywhere.
 */
import { ToolError } from '../../shared/errors'

export interface TimeLeft {
  totalMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  /** True when the target has passed. */
  done: boolean
}

/** Days, hours, minutes and seconds until `target`. After the target everything is 0 and `done` is true. */
export const timeUntil = (target: Date | number, now: Date | number): TimeLeft => {
  const totalMs = Math.max(0, new Date(target).getTime() - new Date(now).getTime())
  const seconds = Math.floor(totalMs / 1000)
  return {
    totalMs,
    days: Math.floor(seconds / 86_400),
    hours: Math.floor((seconds % 86_400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
    done: totalMs === 0,
  }
}

export interface SharedCountdown {
  /** The moment to count down to, in milliseconds since 1970. */
  targetMs: number
  label: string
}

const MAX_LABEL = 80

/** Query string for a share link: `to=1798761600000&label=New+Year`. */
export const encodeCountdown = (countdown: SharedCountdown): string => {
  if (!Number.isFinite(countdown.targetMs))
    throw new ToolError('Pick a date and time to count down to.', 'countdown-no-target')
  const params = new URLSearchParams({ to: String(Math.round(countdown.targetMs)) })
  if (countdown.label.trim()) params.set('label', countdown.label.trim().slice(0, MAX_LABEL))
  return params.toString()
}

/** Reads a share link's query string. Returns `undefined` when it is missing or not valid. */
export const decodeCountdown = (query: string): SharedCountdown | undefined => {
  const params = new URLSearchParams(query)
  const targetMs = Number(params.get('to'))
  if (!params.get('to') || !Number.isSafeInteger(targetMs) || Math.abs(targetMs) > 8.64e15) return undefined
  return { targetMs, label: (params.get('label') ?? '').slice(0, MAX_LABEL) }
}

export type TimerStatus = 'idle' | 'running' | 'paused' | 'done'

export interface TimerState {
  durationMs: number
  status: TimerStatus
  /** Time left when not running. */
  remainingMs: number
  /** Moment the timer ends, only while running. */
  endsAt: number | null
}

/** A timer for `durationMs` (1 second to 100 hours), not started yet. */
export const createTimer = (durationMs: number): TimerState => {
  if (!Number.isFinite(durationMs) || durationMs < 1000 || durationMs > 100 * 3_600_000) {
    throw new ToolError('A timer must be between 1 second and 100 hours.', 'timer-duration')
  }
  return { durationMs, status: 'idle', remainingMs: durationMs, endsAt: null }
}

export const startTimer = (state: TimerState, now: number): TimerState =>
  state.status === 'running'
    ? state
    : state.status === 'done'
      ? startTimer(createTimer(state.durationMs), now)
      : { ...state, status: 'running', endsAt: now + state.remainingMs }

export const pauseTimer = (state: TimerState, now: number): TimerState =>
  state.status !== 'running'
    ? state
    : { ...state, status: 'paused', remainingMs: timerRemaining(state, now), endsAt: null }

export const resetTimer = (state: TimerState): TimerState => createTimer(state.durationMs)

/** Milliseconds left on the timer. */
export const timerRemaining = (state: TimerState, now: number): number =>
  state.status === 'running' && state.endsAt !== null ? Math.max(0, state.endsAt - now) : state.remainingMs

/** Call regularly. Returns `finished: true` once, on the call that notices the end, so the page can ring. */
export const tickTimer = (state: TimerState, now: number): { state: TimerState; finished: boolean } =>
  state.status === 'running' && state.endsAt !== null && now >= state.endsAt
    ? { state: { ...state, status: 'done', remainingMs: 0, endsAt: null }, finished: true }
    : { state, finished: false }
