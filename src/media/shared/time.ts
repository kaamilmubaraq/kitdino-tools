/** Time helpers for the media tools: read "1:30" or "90s" typed by a person, and show seconds as a clock. */

/**
 * Reads a time a person typed and returns seconds, or `undefined` when it makes no sense.
 * Accepts `90`, `90.5`, `1:30`, `01:02:03.5`, `1m30s`, `1h2m3s` and `45s`.
 */
export const parseTime = (text: string): number | undefined => {
  const value = text.trim().toLowerCase()
  if (!value) return undefined

  if (value.includes(':')) {
    const parts = value.split(':')
    if (parts.length > 3 || parts.some((part) => !/^\d+(\.\d+)?$/.test(part))) return undefined
    return parts.reduce((total, part) => total * 60 + Number(part), 0)
  }

  const units = /^(?:(\d+(?:\.\d+)?)h)?(?:(\d+(?:\.\d+)?)m)?(?:(\d+(?:\.\d+)?)s?)?$/.exec(
    value.replace(/\s+/g, ''),
  )
  if (!units || units.slice(1).every((part) => part === undefined)) return undefined
  const [, hours = '0', minutes = '0', seconds = '0'] = units
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds)
}

/** Shows seconds as `m:ss.t`, or `h:mm:ss.t` from one hour up. `decimals` is 0 to 3, default 1. */
export const formatTime = (seconds: number, decimals = 1): string => {
  const safe = Number.isFinite(seconds) && seconds > 0 ? seconds : 0
  const factor = 10 ** decimals
  const rounded = Math.round(safe * factor) / factor
  const whole = Math.floor(rounded)
  const fraction =
    decimals > 0 ? `.${String(Math.round((rounded - whole) * factor)).padStart(decimals, '0')}` : ''
  const h = Math.floor(whole / 3600)
  const m = Math.floor((whole % 3600) / 60)
  const s = String(whole % 60).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}${fraction}` : `${m}:${s}${fraction}`
}

/** Shortest readable length: `45 s`, `3 min 20 s`, `1 h 05 min`. */
export const formatLength = (seconds: number): string => {
  const total = Math.max(0, Math.round(seconds))
  if (total < 60) return `${total} s`
  if (total < 3600) return `${Math.floor(total / 60)} min ${String(total % 60).padStart(2, '0')} s`
  return `${Math.floor(total / 3600)} h ${String(Math.floor((total % 3600) / 60)).padStart(2, '0')} min`
}

export interface TimeRange {
  start: number
  end: number
}

/**
 * Checks a start and end against the media length. A missing start means the beginning, a missing end means the end.
 * Throws a plain message when the range is empty or outside the file.
 */
export const resolveRange = (
  range: { start?: number | undefined; end?: number | undefined },
  duration: number,
  makeError: (message: string) => Error,
  minLength = 0.1,
): TimeRange => {
  const start = range.start ?? 0
  const end = Math.min(range.end ?? duration, duration)
  if (!(start >= 0) || !Number.isFinite(start)) throw makeError('The start time must be 0 or more.')
  if (start >= duration)
    throw makeError(`The start time is after the end of the file (${formatTime(duration)}).`)
  if (end - start < minLength) throw makeError('The end time must be after the start time.')
  return { start, end }
}

/**
 * Moves one edge of a trim selection to `to` (seconds), keeping it inside the file and at least `minLength` long.
 * The other edge stays where it was. Times snap to a tenth of a second, which is what the time fields show.
 */
export const moveTrimEdge = (
  range: TimeRange,
  edge: keyof TimeRange,
  to: number,
  duration: number,
  minLength = 0.1,
): TimeRange => {
  const value = Number.isFinite(to) ? Math.round(to * 10) / 10 : range[edge]
  if (edge === 'start')
    return { start: Math.min(Math.max(0, value), Math.max(0, range.end - minLength)), end: range.end }
  return {
    start: range.start,
    end: Math.max(Math.min(duration, value), Math.min(duration, range.start + minLength)),
  }
}
