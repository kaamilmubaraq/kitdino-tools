import { ToolError } from '../../shared/errors'

export type TimestampUnit = 'seconds' | 'milliseconds' | 'microseconds' | 'nanoseconds'

export interface TimestampOptions {
  /** IANA zone used to show local time and to read dates with no zone. Default: the device's zone. */
  timeZone?: string
  /** Number unit, or `auto` to guess from its size. Default `auto`. */
  unit?: TimestampUnit | 'auto'
  /** The moment "relative" is measured from. Default: now. */
  now?: Date
}

export interface TimestampResult {
  epochSeconds: number
  epochMilliseconds: number
  /** What the input was read as: a number unit, or `date` for date text. */
  readAs: TimestampUnit | 'date'
  /** ISO 8601 in UTC, for example `2026-12-04T10:15:00.000Z`. */
  iso: string
  /** RFC 7231 style, for example `Fri, 04 Dec 2026 10:15:00 GMT`. */
  utc: string
  /** `2026-12-04 15:45:00` in `timeZone`. */
  local: string
  timeZone: string
  /** `+05:30` */
  utcOffset: string
  /** `3 days ago`, `in 2 hours`. */
  relative: string
}

const UNIT_MILLISECONDS: Record<TimestampUnit, number> = {
  seconds: 1000,
  milliseconds: 1,
  microseconds: 0.001,
  nanoseconds: 0.000001,
}

/** Guesses the unit of a Unix timestamp from its size (10 digits are seconds, 13 are milliseconds, and so on). */
export function detectTimestampUnit(value: number): TimestampUnit {
  const size = Math.abs(value)
  if (size < 1e11) return 'seconds'
  if (size < 1e14) return 'milliseconds'
  if (size < 1e17) return 'microseconds'
  return 'nanoseconds'
}

const deviceTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone

interface ZoneParts {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
}

function zoneParts(epochMs: number, timeZone: string): ZoneParts {
  let formatter: Intl.DateTimeFormat
  try {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    })
  } catch (cause) {
    throw new ToolError(
      `"${timeZone}" is not a time zone name. Use a name like Europe/London or America/New_York.`,
      'timestamp-zone',
      { cause },
    )
  }
  const values: Record<string, number> = {}
  for (const part of formatter.formatToParts(new Date(epochMs))) {
    if (part.type !== 'literal') values[part.type] = Number(part.value)
  }
  return values as unknown as ZoneParts
}

/** Offset of a zone from UTC at a moment, in milliseconds (east is positive). */
function zoneOffsetMs(epochMs: number, timeZone: string): number {
  const p = zoneParts(epochMs, timeZone)
  const wall = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second)
  return wall - Math.floor(epochMs / 1000) * 1000
}

/** The UTC moment at which a wall clock in `timeZone` shows these values. */
function wallClockToEpoch(parts: ZoneParts, millisecond: number, timeZone: string): number {
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
    millisecond,
  )
  const first = asUtc - zoneOffsetMs(asUtc, timeZone)
  // Around a daylight-saving change the offset at `first` can differ; correct once.
  return asUtc - zoneOffsetMs(first, timeZone)
}

const pad = (value: number, length = 2) => String(value).padStart(length, '0')

function formatOffset(offsetMs: number): string {
  const sign = offsetMs < 0 ? '-' : '+'
  const minutes = Math.abs(offsetMs) / 60_000
  return `${sign}${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`
}

const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 31_557_600_000],
  ['month', 2_629_800_000],
  ['day', 86_400_000],
  ['hour', 3_600_000],
  ['minute', 60_000],
  ['second', 1000],
]

function describeRelative(epochMs: number, now: Date): string {
  const difference = epochMs - now.getTime()
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  for (const [unit, size] of RELATIVE_UNITS) {
    if (Math.abs(difference) >= size || unit === 'second')
      return formatter.format(Math.round(difference / size), unit)
  }
  return ''
}

const DATE_WITH_ZONE = /(?:z|[+-]\d{2}:?\d{2}|gmt|utc)$/i
const ISO_WALL_CLOCK = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3})\d*)?)?)?$/

/** Reads a number or a date text and returns it in every common form. */
export function convertTimestamp(input: string | number, options: TimestampOptions = {}): TimestampResult {
  const { timeZone = deviceTimeZone(), unit = 'auto', now = new Date() } = options
  const text = String(input).trim()
  if (text === '') throw new ToolError('Enter a Unix timestamp or a date.', 'timestamp-empty')

  let epochMs: number
  let readAs: TimestampResult['readAs']
  if (/^-?\d+(\.\d+)?$/.test(text)) {
    const value = Number(text)
    readAs = unit === 'auto' ? detectTimestampUnit(value) : unit
    epochMs = value * UNIT_MILLISECONDS[readAs]
  } else {
    readAs = 'date'
    const wallClock = ISO_WALL_CLOCK.exec(text)
    if (wallClock && !DATE_WITH_ZONE.test(text)) {
      const [, year, month, day, hour = '0', minute = '0', second = '0', fraction = '0'] = wallClock
      epochMs = wallClockToEpoch(
        { year: +year!, month: +month!, day: +day!, hour: +hour, minute: +minute, second: +second },
        Number(fraction.padEnd(3, '0')),
        timeZone,
      )
    } else {
      epochMs = Date.parse(text)
    }
  }
  const date = new Date(epochMs)
  if (!Number.isFinite(epochMs) || Number.isNaN(date.getTime())) {
    throw new ToolError(
      'Could not read this as a timestamp or date. Try a number like 1767225600 or a date like 2026-12-04 15:30.',
      'timestamp-invalid',
    )
  }
  const p = zoneParts(epochMs, timeZone)
  return {
    epochSeconds: Math.floor(epochMs / 1000),
    epochMilliseconds: Math.floor(epochMs),
    readAs,
    iso: date.toISOString(),
    utc: date.toUTCString(),
    local: `${pad(p.year, 4)}-${pad(p.month)}-${pad(p.day)} ${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}`,
    timeZone,
    utcOffset: formatOffset(zoneOffsetMs(epochMs, timeZone)),
    relative: describeRelative(epochMs, now),
  }
}

/** The current Unix time in seconds and milliseconds. */
export function currentTimestamp(now: Date = new Date()): { seconds: number; milliseconds: number } {
  return { seconds: Math.floor(now.getTime() / 1000), milliseconds: now.getTime() }
}

/** Time zone names the device knows, for a picker. */
export function listTimeZones(): string[] {
  return Intl.supportedValuesOf('timeZone')
}
