import { ToolError } from '../../shared/errors'
import {
  addToDate,
  addWorkingDays,
  calculateAge,
  dateDifference,
  daysInMonth,
  isLeapYear,
  parseDate,
  today,
  weekInfo,
  workingDaysBetween,
} from './index'

describe('parseDate', () => {
  it('accepts real dates and rejects impossible ones', () => {
    expect(parseDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 })
    expect(() => parseDate('2023-02-29')).toThrow(ToolError)
    expect(() => parseDate('2023-13-01')).toThrow(/not a valid date/u)
    expect(() => parseDate('15/03/2023')).toThrow(ToolError)
  })

  it('knows leap years', () => {
    expect([2000, 1900, 2024, 2023].map(isLeapYear)).toEqual([true, false, true, false])
    expect(daysInMonth(2100, 2)).toBe(28)
  })

  it('writes today in local time', () => {
    expect(today(new Date(2026, 11, 4, 23, 59))).toBe('2026-12-04')
  })
})

describe('calculateAge', () => {
  it('gives years, months and days', () => {
    const age = calculateAge('1990-05-20', '2026-03-15')
    expect(age).toMatchObject({ years: 35, months: 9, days: 23, totalMonths: 429 })
    expect(age.totalDays).toBe(13_083)
  })

  it('finds the next birthday and handles birthday today', () => {
    expect(calculateAge('1990-05-20', '2026-03-15').nextBirthday).toEqual({
      date: '2026-05-20',
      weekday: 'Wednesday',
      daysUntil: 66,
    })
    expect(calculateAge('1990-03-15', '2026-03-15')).toMatchObject({
      years: 36,
      months: 0,
      days: 0,
      nextBirthday: { daysUntil: 0 },
    })
  })

  it('moves a 29 February birthday to 1 March in common years', () => {
    expect(calculateAge('2000-02-29', '2026-03-15').nextBirthday.date).toBe('2027-03-01')
    expect(calculateAge('2000-02-29', '2027-01-10').nextBirthday.date).toBe('2027-03-01')
    expect(calculateAge('2000-02-29', '2027-03-02').nextBirthday.date).toBe('2028-02-29')
  })

  it('rejects a birth date in the future', () => {
    expect(() => calculateAge('2030-01-01', '2026-01-01')).toThrow(/after/u)
  })
})

describe('dateDifference', () => {
  it('measures in years, months, days and weeks', () => {
    expect(dateDifference('2024-01-31', '2024-03-01')).toMatchObject({
      years: 0,
      months: 1,
      days: 1,
      totalDays: 30,
      weeks: 4,
      weekRemainderDays: 2,
      reversed: false,
    })
    expect(dateDifference('2020-01-01', '2026-03-15')).toMatchObject({ years: 6, months: 2, days: 14 })
  })

  it('does not care about the order, and can include the end day', () => {
    expect(dateDifference('2024-03-01', '2024-01-31')).toMatchObject({ totalDays: 30, reversed: true })
    expect(dateDifference('2024-01-01', '2024-01-01', { includeEndDay: true }).totalDays).toBe(1)
    expect(dateDifference('2024-01-01', '2024-01-01').totalDays).toBe(0)
  })
})

describe('addToDate', () => {
  it('adds and subtracts, respecting month ends', () => {
    expect(addToDate('2024-01-31', { months: 1 })).toBe('2024-02-29')
    expect(addToDate('2023-01-31', { months: 1 })).toBe('2023-02-28')
    expect(addToDate('2024-02-29', { years: 1 })).toBe('2025-02-28')
    expect(addToDate('2026-03-15', { weeks: 2, days: 3 })).toBe('2026-04-01')
    expect(addToDate('2026-03-15', { months: 3, days: 20 }, -1)).toBe('2025-11-25')
  })

  it('refuses dates out of range', () => {
    expect(() => addToDate('9999-12-01', { months: 2 })).toThrow(ToolError)
  })
})

describe('working days', () => {
  it('counts both ends and skips weekends and holidays', () => {
    expect(workingDaysBetween('2026-03-02', '2026-03-08')).toBe(5)
    expect(workingDaysBetween('2026-03-08', '2026-03-02')).toBe(5)
    expect(workingDaysBetween('2026-03-02', '2026-03-08', { holidays: ['2026-03-04'] })).toBe(4)
    expect(workingDaysBetween('2026-03-02', '2026-03-08', { weekend: [5, 6] })).toBe(5)
  })

  it('adds working days in both directions', () => {
    expect(addWorkingDays('2026-03-06', 1)).toBe('2026-03-09')
    expect(addWorkingDays('2026-03-09', -1)).toBe('2026-03-06')
    expect(addWorkingDays('2026-03-06', 5, { holidays: ['2026-03-09'] })).toBe('2026-03-16')
    expect(addWorkingDays('2026-03-06', 0)).toBe('2026-03-06')
    expect(() => addWorkingDays('2026-03-06', 1, { weekend: [0, 1, 2, 3, 4, 5, 6] })).toThrow(ToolError)
  })
})

describe('weekInfo', () => {
  it('gives ISO week numbers, including year edges', () => {
    expect(weekInfo('2026-03-15')).toEqual({ week: 11, weekYear: 2026, dayOfYear: 74, weekday: 'Sunday' })
    expect(weekInfo('2021-01-01')).toMatchObject({ week: 53, weekYear: 2020 })
    expect(weekInfo('2024-12-30')).toMatchObject({ week: 1, weekYear: 2025 })
    expect(weekInfo('2026-01-01')).toMatchObject({ week: 1, weekYear: 2026, weekday: 'Thursday' })
  })
})
