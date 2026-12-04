import { ToolError } from '../../shared/errors'
import { analyzeCron, CRON_PRESETS, describeCron } from './index'

const from = new Date('2026-12-04T10:00:00Z')

describe('analyzeCron', () => {
  it('describes a schedule and lists upcoming runs', async () => {
    const result = await analyzeCron('*/15 9-17 * * 1-5', { from, timeZone: 'UTC', count: 3 })
    expect(result).toMatchObject({ valid: true, hasSeconds: false })
    if (!result.valid) return
    expect(result.description).toContain('Every 15 minutes')
    expect(result.nextRuns.map((date) => date.toISOString())).toEqual([
      '2026-12-04T10:15:00.000Z',
      '2026-12-04T10:30:00.000Z',
      '2026-12-04T10:45:00.000Z',
    ])
  })

  it('respects the time zone', async () => {
    const result = await analyzeCron('0 9 * * *', { from, timeZone: 'Asia/Tokyo', count: 1 })
    if (!result.valid) throw new Error('expected valid')
    expect(result.nextRuns[0]!.toISOString()).toBe('2026-12-05T00:00:00.000Z')
  })

  it('supports a seconds field and 24-hour text', async () => {
    const result = await analyzeCron('30 0 18 * * *', { from, use24HourTime: true, count: 1 })
    expect(result).toMatchObject({ valid: true, hasSeconds: true })
    if (result.valid) expect(result.description).toContain('18:00:30')
  })

  it('returns a friendly problem instead of throwing', async () => {
    expect(await analyzeCron('')).toMatchObject({ valid: false })
    const tooShort = await analyzeCron('* * *')
    expect(tooShort).toMatchObject({ valid: false })
    expect(!tooShort.valid && tooShort.message).toContain('5 parts')
    const outOfRange = await analyzeCron('99 * * * *')
    expect(outOfRange).toMatchObject({ valid: false })
    expect(!outOfRange.valid && outOfRange.message).toBe('99 is out of range here: use a value from 0 to 59.')
  })

  it('has presets that are all valid', async () => {
    for (const preset of CRON_PRESETS)
      expect((await analyzeCron(preset.expression, { from })).valid, preset.expression).toBe(true)
  })
})

describe('describeCron', () => {
  it('returns the sentence or throws a ToolError', async () => {
    expect(await describeCron('0 0 * * *')).toBe('At 12:00 AM')
    await expect(describeCron('nope')).rejects.toThrowError(ToolError)
  })
})
