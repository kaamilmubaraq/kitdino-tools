import { ToolError } from '../../shared/errors'
import { generateIds, generateNanoId, inspectUuid, ulidTime } from './index'

describe('generateIds', () => {
  it('makes UUID v4 and v7 in many formats', () => {
    expect(generateIds('uuid-v4')[0]).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    )
    expect(generateIds('uuid-v7')[0]).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    )
    expect(generateIds('uuid-v4', { uppercase: true, noHyphens: true })[0]).toMatch(/^[0-9A-F]{32}$/)
    expect(generateIds('uuid-v4', { braces: true })[0]).toMatch(/^\{.{36}\}$/)
  })

  it('makes bulk ids that are unique, and ULIDs that sort in order', () => {
    const ulids = generateIds('ulid', { count: 500 })
    expect(new Set(ulids).size).toBe(500)
    expect([...ulids].sort()).toEqual(ulids)
    expect(new Set(generateIds('uuid-v7', { count: 200 })).size).toBe(200)
  })

  it('rejects counts outside 1 to 10,000', () => {
    expect(() => generateIds('ulid', { count: 0 })).toThrowError(ToolError)
    expect(() => generateIds('ulid', { count: 10_001 })).toThrowError(ToolError)
  })
})

describe('generateNanoId', () => {
  it('uses the requested size and alphabet', () => {
    expect(generateNanoId()).toMatch(/^[A-Za-z0-9_-]{21}$/)
    expect(generateNanoId(40, '01')).toMatch(/^[01]{40}$/)
  })

  it('draws every character of the alphabet about equally often', () => {
    const counts = new Map<string, number>()
    let total = 0
    for (let round = 0; round < 40; round++) {
      for (const character of generateNanoId(256, 'abc')) {
        counts.set(character, (counts.get(character) ?? 0) + 1)
        total++
      }
    }
    for (const count of counts.values()) expect(count / total).toBeGreaterThan(0.28)
  })

  it('rejects silly sizes and alphabets', () => {
    expect(() => generateNanoId(0)).toThrowError(ToolError)
    expect(() => generateNanoId(10, 'a')).toThrowError(ToolError)
  })
})

describe('inspect', () => {
  it('reads UUID version and v7 time', () => {
    expect(inspectUuid('550e8400-e29b-41d4-a716-446655440000')).toEqual({ valid: true, version: 4 })
    expect(inspectUuid('550E8400E29B41D4A716446655440000')).toEqual({ valid: true, version: 4 })
    const info = inspectUuid(generateIds('uuid-v7')[0]!)
    expect(info.version).toBe(7)
    expect(Math.abs(info.createdAt!.getTime() - Date.now())).toBeLessThan(5000)
    expect(inspectUuid('nope')).toEqual({ valid: false })
  })

  it('reads the time in a ULID', () => {
    expect(ulidTime('01ARZ3NDEKTSV4RRFFQ69G5FAV').toISOString()).toBe('2016-07-30T23:54:10.259Z')
    expect(() => ulidTime('bad')).toThrowError(ToolError)
  })
})
