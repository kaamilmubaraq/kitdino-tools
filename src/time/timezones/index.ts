/**
 * Time zones with the browser's own Intl data (the IANA database): the time in any zone,
 * converting a meeting time between zones, a world clock and a meeting planner. No libraries.
 */
import { ToolError } from '../../shared/errors'

export interface PopularZone {
  /** IANA id such as "Europe/London". */
  id: string
  city: string
  country: string
}

/** Cities people most often compare. Any IANA zone works; this is only the quick-pick list. */
export const POPULAR_ZONES: readonly PopularZone[] = [
  { id: 'America/Los_Angeles', city: 'Los Angeles', country: 'United States' },
  { id: 'America/Denver', city: 'Denver', country: 'United States' },
  { id: 'America/Chicago', city: 'Chicago', country: 'United States' },
  { id: 'America/New_York', city: 'New York', country: 'United States' },
  { id: 'America/Toronto', city: 'Toronto', country: 'Canada' },
  { id: 'America/Mexico_City', city: 'Mexico City', country: 'Mexico' },
  { id: 'America/Sao_Paulo', city: 'Sao Paulo', country: 'Brazil' },
  { id: 'America/Argentina/Buenos_Aires', city: 'Buenos Aires', country: 'Argentina' },
  { id: 'UTC', city: 'UTC', country: 'Coordinated Universal Time' },
  { id: 'Europe/London', city: 'London', country: 'United Kingdom' },
  { id: 'Europe/Dublin', city: 'Dublin', country: 'Ireland' },
  { id: 'Europe/Lisbon', city: 'Lisbon', country: 'Portugal' },
  { id: 'Europe/Paris', city: 'Paris', country: 'France' },
  { id: 'Europe/Berlin', city: 'Berlin', country: 'Germany' },
  { id: 'Europe/Madrid', city: 'Madrid', country: 'Spain' },
  { id: 'Europe/Rome', city: 'Rome', country: 'Italy' },
  { id: 'Europe/Istanbul', city: 'Istanbul', country: 'Turkey' },
  { id: 'Europe/Moscow', city: 'Moscow', country: 'Russia' },
  { id: 'Africa/Lagos', city: 'Lagos', country: 'Nigeria' },
  { id: 'Africa/Cairo', city: 'Cairo', country: 'Egypt' },
  { id: 'Africa/Johannesburg', city: 'Johannesburg', country: 'South Africa' },
  { id: 'Africa/Nairobi', city: 'Nairobi', country: 'Kenya' },
  { id: 'Asia/Dubai', city: 'Dubai', country: 'United Arab Emirates' },
  { id: 'Asia/Karachi', city: 'Karachi', country: 'Pakistan' },
  { id: 'Asia/Kolkata', city: 'Mumbai and Delhi', country: 'India' },
  { id: 'Asia/Dhaka', city: 'Dhaka', country: 'Bangladesh' },
  { id: 'Asia/Bangkok', city: 'Bangkok', country: 'Thailand' },
  { id: 'Asia/Jakarta', city: 'Jakarta', country: 'Indonesia' },
  { id: 'Asia/Singapore', city: 'Singapore', country: 'Singapore' },
  { id: 'Asia/Hong_Kong', city: 'Hong Kong', country: 'Hong Kong' },
  { id: 'Asia/Shanghai', city: 'Shanghai and Beijing', country: 'China' },
  { id: 'Asia/Manila', city: 'Manila', country: 'Philippines' },
  { id: 'Asia/Tokyo', city: 'Tokyo', country: 'Japan' },
  { id: 'Asia/Seoul', city: 'Seoul', country: 'South Korea' },
  { id: 'Australia/Perth', city: 'Perth', country: 'Australia' },
  { id: 'Australia/Sydney', city: 'Sydney', country: 'Australia' },
  { id: 'Pacific/Auckland', city: 'Auckland', country: 'New Zealand' },
  { id: 'Pacific/Honolulu', city: 'Honolulu', country: 'United States' },
]

/** True when the runtime knows this IANA zone id. */
export const isValidTimeZone = (zone: string): boolean => {
  try {
    new Intl.DateTimeFormat('en', { timeZone: zone })
    return true
  } catch {
    return false
  }
}

const requireZone = (zone: string): string => {
  if (!isValidTimeZone(zone))
    throw new ToolError(`"${zone}" is not a time zone we know. Try one like Europe/London.`, 'tz-unknown')
  return zone
}

const formatters = new Map<string, Intl.DateTimeFormat>()

const formatterFor = (zone: string): Intl.DateTimeFormat => {
  let formatter = formatters.get(zone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
    formatters.set(zone, formatter)
  }
  return formatter
}

export interface WallTime {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
  /** 0 = Sunday ... 6 = Saturday */
  weekday: number
}

/** The clock and calendar reading in a zone at a moment. */
export const wallTimeIn = (zone: string, at: Date): WallTime => {
  const parts = Object.fromEntries(
    formatterFor(requireZone(zone))
      .formatToParts(at)
      .map((part) => [part.type, part.value]),
  )
  const wall = {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour) % 24,
    minute: Number(parts.minute),
    second: Number(parts.second),
  }
  const weekday = new Date(Date.UTC(wall.year, wall.month - 1, wall.day)).getUTCDay()
  return { ...wall, weekday }
}

const asUtcMs = (wall: Omit<WallTime, 'weekday'>): number => {
  const date = new Date(0)
  date.setUTCFullYear(wall.year, wall.month - 1, wall.day)
  date.setUTCHours(wall.hour, wall.minute, wall.second, 0)
  return date.getTime()
}

/** Minutes the zone is ahead of UTC at a moment (negative when behind). */
export const offsetMinutesAt = (zone: string, at: Date): number =>
  Math.round((asUtcMs(wallTimeIn(zone, at)) - Math.floor(at.getTime() / 1000) * 1000) / 60_000)

/** "UTC+5:30", "UTC-8", "UTC". */
export const formatOffset = (minutes: number): string => {
  if (minutes === 0) return 'UTC'
  const abs = Math.abs(minutes)
  const rest = abs % 60
  return `UTC${minutes < 0 ? '-' : '+'}${Math.floor(abs / 60)}${rest ? `:${String(rest).padStart(2, '0')}` : ''}`
}

export interface ZoneClock {
  zone: string
  /** "2026-03-15" */
  date: string
  /** "14:05", 24-hour. */
  time: string
  weekday: string
  offsetMinutes: number
  offset: string
  /** Short zone name when the runtime has one, such as "GMT+1" or "EST". */
  abbreviation: string
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** What a clock in `zone` shows at moment `at`. */
export const clockIn = (zone: string, at: Date): ZoneClock => {
  const wall = wallTimeIn(zone, at)
  const offsetMinutes = offsetMinutesAt(zone, at)
  const abbreviation =
    new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'short' })
      .formatToParts(at)
      .find((part) => part.type === 'timeZoneName')?.value ?? ''
  const pad = (n: number, width = 2) => String(n).padStart(width, '0')
  return {
    zone,
    date: `${pad(wall.year, 4)}-${pad(wall.month)}-${pad(wall.day)}`,
    time: `${pad(wall.hour)}:${pad(wall.minute)}`,
    weekday: WEEKDAYS[wall.weekday]!,
    offsetMinutes,
    offset: formatOffset(offsetMinutes),
    abbreviation,
  }
}

/** The world clock: the same moment in several zones. */
export const worldClock = (zones: readonly string[], at: Date = new Date()): ZoneClock[] =>
  zones.map((zone) => clockIn(zone, at))

export interface ZonedMoment {
  /** The exact moment in time. */
  instant: Date
  /** True when the wall time does not exist (clocks jumped forward); the moment after the jump is used. */
  skipped: boolean
  /** True when the wall time happens twice (clocks went back); the first time is used. */
  repeated: boolean
}

/** Turns a wall time in a zone ("2026-03-15 09:30 in Europe/London") into the exact moment. */
export const zonedMoment = (date: string, time: string, zone: string): ZonedMoment => {
  requireZone(zone)
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/u.exec(date)
  const timeMatch = /^(\d{1,2}):(\d{2})$/u.exec(time)
  if (!dateMatch || !timeMatch || Number(timeMatch[1]) > 23 || Number(timeMatch[2]) > 59) {
    throw new ToolError('Enter the date as 2026-03-15 and the time as 09:30.', 'tz-bad-input')
  }
  const wall = {
    year: Number(dateMatch[1]),
    month: Number(dateMatch[2]),
    day: Number(dateMatch[3]),
    hour: Number(timeMatch[1]),
    minute: Number(timeMatch[2]),
    second: 0,
  }
  const guess = asUtcMs(wall)
  const matches = new Set<number>()
  // The right offset is one of the offsets in force a day either side; keep the ones that map back to the wall time.
  for (const probe of [guess - 86_400_000, guess, guess + 86_400_000]) {
    const candidate = guess - offsetMinutesAt(zone, new Date(probe)) * 60_000
    if (asUtcMs(wallTimeIn(zone, new Date(candidate))) === guess) matches.add(candidate)
  }
  if (matches.size > 0) {
    const sorted = [...matches].sort((a, b) => a - b)
    return { instant: new Date(sorted[0]!), skipped: false, repeated: sorted.length > 1 }
  }
  // In the gap: use the offset from before the jump, which lands just after it.
  const before = offsetMinutesAt(zone, new Date(guess - 86_400_000))
  return { instant: new Date(guess - before * 60_000), skipped: true, repeated: false }
}

export interface Conversion extends ZonedMoment {
  from: ZoneClock
  to: ZoneClock
}

/** Converts a date and time in one zone to another zone. */
export const convertTime = (date: string, time: string, fromZone: string, toZone: string): Conversion => {
  const moment = zonedMoment(date, time, fromZone)
  return {
    ...moment,
    from: clockIn(fromZone, moment.instant),
    to: clockIn(requireZone(toZone), moment.instant),
  }
}

export interface PlannerOptions {
  /** The day to plan, as it is in the first zone ("2026-03-15"). */
  date: string
  /** First working hour, 0 to 23. Default 9. */
  workStart?: number
  /** Hour work ends, 1 to 24. Default 17. */
  workEnd?: number
}

export interface PlannerSlot {
  /** The moment this one-hour slot starts. */
  instant: Date
  clocks: ZoneClock[]
  /** True when the whole hour is inside working hours in every zone. */
  everyoneWorking: boolean
}

/** One slot per hour of `date` in the first zone, marking the hours that suit everyone. */
export const planMeeting = (zones: readonly string[], options: PlannerOptions): PlannerSlot[] => {
  const { date, workStart = 9, workEnd = 17 } = options
  if (zones.length === 0) throw new ToolError('Add at least one time zone.', 'tz-no-zones')
  if (!(workStart >= 0 && workStart < workEnd && workEnd <= 24))
    throw new ToolError('Working hours must start before they end, between 0 and 24.', 'tz-bad-hours')
  const { instant: dayStart } = zonedMoment(date, '00:00', zones[0]!)
  return Array.from({ length: 24 }, (_, hour) => {
    const instant = new Date(dayStart.getTime() + hour * 3_600_000)
    const clocks = zones.map((zone) => clockIn(zone, instant))
    const everyoneWorking = zones.every((zone) => {
      const wall = wallTimeIn(zone, instant)
      const startMinute = wall.hour * 60 + wall.minute
      return startMinute >= workStart * 60 && startMinute + 60 <= workEnd * 60
    })
    return { instant, clocks, everyoneWorking }
  })
}

/** Every zone id the runtime knows, sorted. Empty on very old runtimes. */
export const allTimeZones = (): string[] =>
  typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : []
