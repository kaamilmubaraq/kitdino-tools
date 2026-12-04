/**
 * Calendar maths on plain dates ("2026-03-15"): age, difference between dates, adding time,
 * working days and week numbers. Dates have no time zone here, so results never shift by a day.
 */
import { ToolError } from '../../shared/errors'

export interface CalendarDate {
  year: number
  /** 1 to 12. */
  month: number
  day: number
}

const MS_PER_DAY = 86_400_000
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const

/** Days since 1970-01-01 for a calendar date. */
const toEpochDay = ({ year, month, day }: CalendarDate): number => {
  const date = new Date(0)
  date.setUTCFullYear(year, month - 1, day)
  return Math.round(date.getTime() / MS_PER_DAY)
}

const fromEpochDay = (epochDay: number): CalendarDate => {
  const date = new Date(epochDay * MS_PER_DAY)
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() }
}

export const isLeapYear = (year: number): boolean => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0

export const daysInMonth = (year: number, month: number): number =>
  month === 2 ? (isLeapYear(year) ? 29 : 28) : [4, 6, 9, 11].includes(month) ? 30 : 31

/** Reads "YYYY-MM-DD". Throws a `ToolError` for text that is not a real date (such as 2026-02-30). */
export const parseDate = (text: string): CalendarDate => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/u.exec(text.trim())
  const date = match && { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) }
  if (
    !date ||
    date.year < 1 ||
    date.month < 1 ||
    date.month > 12 ||
    date.day < 1 ||
    date.day > daysInMonth(date.year, date.month)
  ) {
    throw new ToolError(`"${text}" is not a valid date. Use the form 2026-03-15.`, 'date-invalid')
  }
  return date
}

/** Writes a date as "YYYY-MM-DD". */
export const formatDate = ({ year, month, day }: CalendarDate): string =>
  `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`

/** Today's date in the computer's own time zone. */
export const today = (now = new Date()): string =>
  formatDate({ year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() })

export const weekdayName = (date: string): string =>
  WEEKDAYS[(((toEpochDay(parseDate(date)) + 4) % 7) + 7) % 7]!

export interface Span {
  years: number
  months: number
  days: number
}

/** Moves a date by whole months. A day past the end of the target month snaps to its last day (31 Jan + 1 month = 28/29 Feb). */
const shiftMonths = (date: CalendarDate, months: number): CalendarDate => {
  const total = date.year * 12 + (date.month - 1) + months
  const year = Math.floor(total / 12)
  const month = (total % 12) + 1
  if (year < 1 || year > 9999)
    throw new ToolError('That date is out of range (years 1 to 9999).', 'date-range')
  return { year, month, day: Math.min(date.day, daysInMonth(year, month)) }
}

/** Whole years, months and days from `from` to `to` (`from` must not be later). */
const spanBetween = (from: CalendarDate, to: CalendarDate): Span => {
  let totalMonths = (to.year - from.year) * 12 + (to.month - from.month)
  if (to.day < from.day) totalMonths--
  const days = toEpochDay(to) - toEpochDay(shiftMonths(from, totalMonths))
  return { years: Math.floor(totalMonths / 12), months: totalMonths % 12, days }
}

export interface DateDifference extends Span {
  totalDays: number
  /** Whole weeks, and the days left over. */
  weeks: number
  weekRemainderDays: number
  /** True when the second date is earlier than the first. */
  reversed: boolean
}

/** The gap between two dates in years, months, days and total days. Order does not matter. */
export const dateDifference = (
  first: string,
  second: string,
  options: { includeEndDay?: boolean } = {},
): DateDifference => {
  const a = parseDate(first)
  const b = parseDate(second)
  const reversed = toEpochDay(b) < toEpochDay(a)
  const [from, to] = reversed ? [b, a] : [a, b]
  const totalDays = toEpochDay(to) - toEpochDay(from) + (options.includeEndDay ? 1 : 0)
  return {
    ...spanBetween(from, to),
    totalDays,
    weeks: Math.floor(totalDays / 7),
    weekRemainderDays: totalDays % 7,
    reversed,
  }
}

export interface Age extends Span {
  totalMonths: number
  totalWeeks: number
  totalDays: number
  nextBirthday: { date: string; weekday: string; daysUntil: number }
}

/** Exact age on a date (default today). People born on 29 February have their birthday on 1 March in common years. */
export const calculateAge = (birthDate: string, on: string = today()): Age => {
  const birth = parseDate(birthDate)
  const target = parseDate(on)
  const totalDays = toEpochDay(target) - toEpochDay(birth)
  if (totalDays < 0)
    throw new ToolError('The birth date is after the date you are measuring to.', 'age-future')
  const span = spanBetween(birth, target)

  const birthdayIn = (year: number): CalendarDate =>
    birth.month === 2 && birth.day === 29 && !isLeapYear(year)
      ? { year, month: 3, day: 1 }
      : { year, month: birth.month, day: birth.day }
  let next = birthdayIn(target.year)
  if (toEpochDay(next) < toEpochDay(target)) next = birthdayIn(target.year + 1)
  const nextDate = formatDate(next)
  return {
    ...span,
    totalMonths: span.years * 12 + span.months,
    totalWeeks: Math.floor(totalDays / 7),
    totalDays,
    nextBirthday: {
      date: nextDate,
      weekday: weekdayName(nextDate),
      daysUntil: toEpochDay(next) - toEpochDay(target),
    },
  }
}

export interface Duration {
  years?: number
  months?: number
  weeks?: number
  days?: number
}

/** Adds (or with `direction: -1` subtracts) time. Month ends are respected: 31 Jan plus 1 month is 28 or 29 Feb. */
export const addToDate = (date: string, duration: Duration, direction: 1 | -1 = 1): string => {
  const moved = shiftMonths(
    parseDate(date),
    direction * ((duration.years ?? 0) * 12 + (duration.months ?? 0)),
  )
  return formatDate(
    fromEpochDay(toEpochDay(moved) + direction * ((duration.weeks ?? 0) * 7 + (duration.days ?? 0))),
  )
}

export interface WorkingDayOptions {
  /** Days that are not worked, as "YYYY-MM-DD". */
  holidays?: readonly string[]
  /** Weekdays that are days off, 0 = Sunday ... 6 = Saturday. Default Saturday and Sunday. */
  weekend?: readonly number[]
}

const isWorkingDay = (epochDay: number, holidays: Set<number>, weekend: readonly number[]): boolean =>
  !weekend.includes((((epochDay + 4) % 7) + 7) % 7) && !holidays.has(epochDay)

const holidaySet = (holidays: readonly string[] = []) =>
  new Set(holidays.map((holiday) => toEpochDay(parseDate(holiday))))

/** Working days from one date to another, counting both ends (like Excel's NETWORKDAYS). */
export const workingDaysBetween = (
  first: string,
  second: string,
  options: WorkingDayOptions = {},
): number => {
  const { weekend = [0, 6] } = options
  const holidays = holidaySet(options.holidays)
  const [from, to] = [toEpochDay(parseDate(first)), toEpochDay(parseDate(second))].sort((a, b) => a - b) as [
    number,
    number,
  ]
  let count = 0
  for (let day = from; day <= to; day++) if (isWorkingDay(day, holidays, weekend)) count++
  return count
}

/** The date `count` working days after (or before, if negative) `date`. */
export const addWorkingDays = (date: string, count: number, options: WorkingDayOptions = {}): string => {
  const { weekend = [0, 6] } = options
  if (weekend.length >= 7)
    throw new ToolError(
      'Every day of the week is a day off, so there are no working days.',
      'date-no-working-days',
    )
  const holidays = holidaySet(options.holidays)
  const step = count < 0 ? -1 : 1
  let day = toEpochDay(parseDate(date))
  for (let left = Math.abs(Math.trunc(count)); left > 0; ) {
    day += step
    if (isWorkingDay(day, holidays, weekend)) left--
  }
  return formatDate(fromEpochDay(day))
}

export interface WeekInfo {
  /** ISO 8601 week number, 1 to 53. Weeks start on Monday and week 1 holds the first Thursday. */
  week: number
  /** The year the ISO week belongs to (can differ from the calendar year in early January and late December). */
  weekYear: number
  dayOfYear: number
  weekday: string
}

export const weekInfo = (date: string): WeekInfo => {
  const parsed = parseDate(date)
  const day = toEpochDay(parsed)
  const mondayBased = (((day + 3) % 7) + 7) % 7
  const thursday = day - mondayBased + 3
  const weekYear = fromEpochDay(thursday).year
  const jan1 = toEpochDay({ year: weekYear, month: 1, day: 1 })
  return {
    week: Math.floor((thursday - jan1) / 7) + 1,
    weekYear,
    dayOfYear: day - toEpochDay({ year: parsed.year, month: 1, day: 1 }) + 1,
    weekday: weekdayName(date),
  }
}
