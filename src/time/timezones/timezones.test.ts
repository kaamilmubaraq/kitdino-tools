import { ToolError } from '../../shared/errors'
import {
  allTimeZones,
  clockIn,
  convertTime,
  formatOffset,
  isValidTimeZone,
  offsetMinutesAt,
  POPULAR_ZONES,
  planMeeting,
  worldClock,
  zonedMoment,
} from './index'

const winter = new Date('2026-01-15T12:00:00Z')
const summer = new Date('2026-07-15T12:00:00Z')

describe('offsets and clocks', () => {
  it('knows offsets, including daylight saving and half hours', () => {
    expect(offsetMinutesAt('America/New_York', winter)).toBe(-300)
    expect(offsetMinutesAt('America/New_York', summer)).toBe(-240)
    expect(offsetMinutesAt('Asia/Kolkata', winter)).toBe(330)
    expect(offsetMinutesAt('UTC', winter)).toBe(0)
    expect(offsetMinutesAt('Asia/Kathmandu', winter)).toBe(345)
  })

  it('formats offsets', () => {
    expect([0, 330, -480, 345, 60].map(formatOffset)).toEqual([
      'UTC',
      'UTC+5:30',
      'UTC-8',
      'UTC+5:45',
      'UTC+1',
    ])
  })

  it('shows what a clock reads', () => {
    expect(clockIn('Asia/Tokyo', winter)).toMatchObject({
      date: '2026-01-15',
      time: '21:00',
      weekday: 'Thursday',
      offset: 'UTC+9',
    })
    expect(clockIn('Pacific/Auckland', winter)).toMatchObject({ date: '2026-01-16', time: '01:00' })
  })

  it('builds a world clock and reads midnight as 00', () => {
    expect(
      worldClock(['Europe/London', 'Asia/Dubai'], new Date('2026-03-15T20:00:00Z')).map((c) => c.time),
    ).toEqual(['20:00', '00:00'])
  })

  it('rejects unknown zones', () => {
    expect(isValidTimeZone('Mars/Olympus')).toBe(false)
    expect(() => clockIn('Mars/Olympus', winter)).toThrow(ToolError)
  })

  it('has valid quick-pick zones', () => {
    for (const zone of POPULAR_ZONES) expect(isValidTimeZone(zone.id), zone.id).toBe(true)
    expect(allTimeZones().length).toBeGreaterThan(100)
  })
})

describe('convertTime', () => {
  it('converts a meeting between zones', () => {
    const result = convertTime('2026-03-15', '09:30', 'Europe/London', 'Asia/Kolkata')
    expect(result.to).toMatchObject({ date: '2026-03-15', time: '15:00' })
    expect(result.instant.toISOString()).toBe('2026-03-15T09:30:00.000Z')
  })

  it('crosses the date line and daylight saving boundaries', () => {
    expect(convertTime('2026-03-15', '23:00', 'America/Los_Angeles', 'Asia/Tokyo').to).toMatchObject({
      date: '2026-03-16',
      time: '15:00',
    })
    // US clocks changed on 8 March 2026, Europe's on 29 March: London is only 4 hours ahead of New York in between.
    expect(convertTime('2026-03-15', '12:00', 'America/New_York', 'Europe/London').to.time).toBe('16:00')
  })

  it('flags times that do not exist or happen twice', () => {
    const gap = zonedMoment('2026-03-08', '02:30', 'America/New_York')
    expect(gap.skipped).toBe(true)
    expect(gap.instant.toISOString()).toBe('2026-03-08T07:30:00.000Z')
    const twice = zonedMoment('2026-11-01', '01:30', 'America/New_York')
    expect(twice).toMatchObject({ repeated: true, skipped: false })
    expect(twice.instant.toISOString()).toBe('2026-11-01T05:30:00.000Z')
    expect(zonedMoment('2026-06-01', '12:00', 'America/New_York')).toMatchObject({
      repeated: false,
      skipped: false,
    })
  })

  it('rejects malformed input', () => {
    expect(() => zonedMoment('15/03/2026', '09:30', 'UTC')).toThrow(ToolError)
    expect(() => zonedMoment('2026-03-15', '25:00', 'UTC')).toThrow(ToolError)
  })
})

describe('planMeeting', () => {
  it('finds the hours that suit London and New York', () => {
    const slots = planMeeting(['Europe/London', 'America/New_York'], { date: '2026-01-15' })
    expect(slots).toHaveLength(24)
    const good = slots.filter((slot) => slot.everyoneWorking).map((slot) => slot.clocks[0]!.time)
    expect(good).toEqual(['14:00', '15:00', '16:00'])
  })

  it('finds a single hour for Tokyo and Los Angeles, and none with shorter days', () => {
    const slots = planMeeting(['Asia/Tokyo', 'America/Los_Angeles'], { date: '2026-01-15' })
    expect(slots.filter((slot) => slot.everyoneWorking).map((slot) => slot.clocks[0]!.time)).toEqual([
      '09:00',
    ])
    expect(
      planMeeting(['Asia/Tokyo', 'America/Los_Angeles'], {
        date: '2026-01-15',
        workStart: 10,
        workEnd: 16,
      }).some((slot) => slot.everyoneWorking),
    ).toBe(false)
  })

  it('validates its inputs', () => {
    expect(() => planMeeting([], { date: '2026-01-15' })).toThrow(ToolError)
    expect(() => planMeeting(['UTC'], { date: '2026-01-15', workStart: 18, workEnd: 9 })).toThrow(ToolError)
  })
})
