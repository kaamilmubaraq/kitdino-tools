import { ToolError } from '../../shared/errors'
import { convertTimestamp, currentTimestamp, detectTimestampUnit, listTimeZones } from './index'

const now = new Date('2026-12-04T12:00:00Z')

describe('convertTimestamp', () => {
  it('reads seconds, milliseconds, microseconds and nanoseconds by size', () => {
    expect(detectTimestampUnit(1_700_000_000)).toBe('seconds')
    expect(detectTimestampUnit(1_700_000_000_000)).toBe('milliseconds')
    expect(detectTimestampUnit(1_700_000_000_000_000)).toBe('microseconds')
    expect(detectTimestampUnit(1_700_000_000_000_000_000)).toBe('nanoseconds')
    const result = convertTimestamp('1700000000', { timeZone: 'UTC', now })
    expect(result).toMatchObject({
      readAs: 'seconds',
      epochSeconds: 1700000000,
      iso: '2023-11-14T22:13:20.000Z',
      local: '2023-11-14 22:13:20',
      utcOffset: '+00:00',
    })
    expect(convertTimestamp('1700000000123', { timeZone: 'UTC', now }).epochMilliseconds).toBe(1700000000123)
  })

  it('shows local time in another zone with its offset', () => {
    const result = convertTimestamp(1700000000, { timeZone: 'Asia/Kolkata', now })
    expect(result.local).toBe('2023-11-15 03:43:20')
    expect(result.utcOffset).toBe('+05:30')
  })

  it('reads a zone-less date on the wall clock of the chosen zone', () => {
    expect(convertTimestamp('2026-07-01 12:00', { timeZone: 'America/New_York', now }).iso).toBe(
      '2026-07-01T16:00:00.000Z',
    )
    expect(convertTimestamp('2026-01-01T12:00:00', { timeZone: 'America/New_York', now }).iso).toBe(
      '2026-01-01T17:00:00.000Z',
    )
    expect(convertTimestamp('2026-12-04', { timeZone: 'UTC', now }).epochSeconds).toBe(1796342400)
  })

  it('respects an explicit zone in the text', () => {
    expect(convertTimestamp('2026-12-04T12:00:00+02:00', { timeZone: 'UTC', now }).iso).toBe(
      '2026-12-04T10:00:00.000Z',
    )
    expect(convertTimestamp('2026-12-04T12:00:00Z', { timeZone: 'UTC', now }).readAs).toBe('date')
  })

  it('describes the time relative to now', () => {
    expect(convertTimestamp('2026-12-04T11:00:00Z', { now }).relative).toBe('1 hour ago')
    expect(convertTimestamp('2026-12-07T12:00:00Z', { now }).relative).toBe('in 3 days')
  })

  it('explains bad input', () => {
    expect(() => convertTimestamp('hello')).toThrowError(ToolError)
    expect(() => convertTimestamp('')).toThrowError(ToolError)
    expect(() => convertTimestamp('99999999999999999999999')).toThrowError(ToolError)
    expect(() => convertTimestamp(1, { timeZone: 'Mars/Base' })).toThrowError(/time zone/)
  })

  it('exposes the clock and the zone list', () => {
    expect(currentTimestamp(now)).toEqual({ seconds: 1796385600, milliseconds: 1796385600000 })
    expect(listTimeZones()).toContain('Europe/London')
  })
})
