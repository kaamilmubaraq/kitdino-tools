/** Stopwatch with laps as a pure state machine. Every function takes `now` in milliseconds. */

export interface Lap {
  /** 1, 2, 3 ... */
  number: number
  /** Time since the previous lap. */
  lapMs: number
  /** Time since the start. */
  totalMs: number
}

export interface StopwatchState {
  running: boolean
  /** Time counted before the current run started. */
  elapsedBeforeMs: number
  /** Moment the current run started, only while running. */
  startedAt: number | null
  laps: Lap[]
}

export const createStopwatch = (): StopwatchState => ({
  running: false,
  elapsedBeforeMs: 0,
  startedAt: null,
  laps: [],
})

/** Total time counted so far. */
export const elapsed = (state: StopwatchState, now: number): number =>
  state.elapsedBeforeMs + (state.running && state.startedAt !== null ? Math.max(0, now - state.startedAt) : 0)

export const start = (state: StopwatchState, now: number): StopwatchState =>
  state.running ? state : { ...state, running: true, startedAt: now }

export const stop = (state: StopwatchState, now: number): StopwatchState =>
  state.running ? { ...state, running: false, startedAt: null, elapsedBeforeMs: elapsed(state, now) } : state

/** Records a lap. Does nothing while stopped. */
export const lap = (state: StopwatchState, now: number): StopwatchState => {
  if (!state.running) return state
  const totalMs = elapsed(state, now)
  const previousTotal = state.laps[state.laps.length - 1]?.totalMs ?? 0
  return {
    ...state,
    laps: [...state.laps, { number: state.laps.length + 1, lapMs: totalMs - previousTotal, totalMs }],
  }
}

export const reset = (): StopwatchState => createStopwatch()

/** The fastest and slowest lap, once there are at least two. */
export const lapExtremes = (laps: readonly Lap[]): { fastest: Lap; slowest: Lap } | undefined => {
  if (laps.length < 2) return undefined
  const byTime = [...laps].sort((a, b) => a.lapMs - b.lapMs)
  return { fastest: byTime[0]!, slowest: byTime[byTime.length - 1]! }
}
