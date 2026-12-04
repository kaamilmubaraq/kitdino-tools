import { ToolError } from '../../shared/errors'
import {
  flipCoins,
  layoutWheel,
  parseEntries,
  pickRandom,
  randomNumbers,
  rollDice,
  spinWheel,
  splitIntoTeams,
} from './index'

describe('parseEntries', () => {
  it('reads lines, or commas on a single line, and trims blanks', () => {
    expect(parseEntries('Ann\n\n Bob \r\nCy')).toEqual(['Ann', 'Bob', 'Cy'])
    expect(parseEntries('Ann, Bob,,Cy')).toEqual(['Ann', 'Bob', 'Cy'])
    expect(parseEntries('a\nb, c')).toEqual(['a', 'b, c'])
    expect(parseEntries('a\na\nb', { unique: true })).toEqual(['a', 'b'])
    expect(parseEntries('  ')).toEqual([])
  })
})

describe('pickRandom', () => {
  it('picks distinct entries by default', () => {
    const picked = pickRandom(['a', 'b', 'c', 'd'], 3)
    expect(new Set(picked).size).toBe(3)
  })

  it('allows repeats on request, and rejects impossible asks', () => {
    expect(pickRandom(['a'], 5, { repeats: true })).toEqual(['a', 'a', 'a', 'a', 'a'])
    expect(() => pickRandom(['a'], 2)).toThrowError(ToolError)
    expect(() => pickRandom([], 1)).toThrowError(ToolError)
    expect(() => pickRandom(['a'], 0)).toThrowError(ToolError)
  })

  it('is fair: every entry is picked about equally often', () => {
    const counts = { a: 0, b: 0, c: 0 }
    for (let round = 0; round < 3000; round++) counts[pickRandom(['a', 'b', 'c'])[0] as 'a']++
    for (const count of Object.values(counts)) expect(count).toBeGreaterThan(850)
  })
})

describe('wheel', () => {
  it('lays out equal and weighted slices', () => {
    expect(layoutWheel(['a', 'b', 'c', 'd']).map((slice) => slice.endDegrees)).toEqual([90, 180, 270, 360])
    const weighted = layoutWheel([{ label: 'x', weight: 3 }, { label: 'y' }])
    expect(weighted.map((slice) => slice.endDegrees)).toEqual([270, 360])
    expect(() => layoutWheel(['only'])).toThrowError(ToolError)
    expect(() => layoutWheel([{ label: 'x', weight: 0 }, 'y'])).toThrowError(ToolError)
  })

  it('turns the wheel so the pointer ends inside the winning slice', () => {
    for (let round = 0; round < 200; round++) {
      const spin = spinWheel(['a', 'b', 'c', 'd', 'e'], { turns: 4 })
      const pointer = (((360 - (spin.rotationDegrees % 360)) % 360) + 360) % 360
      const slice = spin.slices[spin.winnerIndex]!
      expect(spin.winner).toBe(slice.label)
      expect(pointer).toBeGreaterThan(slice.startDegrees)
      expect(pointer).toBeLessThan(slice.endDegrees)
      expect(spin.rotationDegrees).toBeGreaterThan(4 * 360)
    }
  })

  it('wins in proportion to weight', () => {
    let heavy = 0
    for (let round = 0; round < 2000; round++)
      if (spinWheel([{ label: 'heavy', weight: 3 }, 'light']).winner === 'heavy') heavy++
    expect(heavy / 2000).toBeGreaterThan(0.7)
    expect(heavy / 2000).toBeLessThan(0.8)
  })
})

describe('randomNumbers', () => {
  it('stays inside the range, both ends included', () => {
    const seen = new Set(randomNumbers({ min: 1, max: 3, count: 500 }))
    expect([...seen].sort()).toEqual([1, 2, 3])
  })

  it('supports unique numbers and decimals', () => {
    const unique = randomNumbers({ min: 1, max: 10, count: 10, unique: true })
    expect([...unique].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    const decimals = randomNumbers({ min: 0, max: 1, count: 50, decimals: 2 })
    for (const value of decimals) expect(Math.round(value * 100)).toBeCloseTo(value * 100, 6)
    const big = randomNumbers({ min: 1, max: 1_000_000, count: 20, unique: true })
    expect(new Set(big).size).toBe(20)
  })

  it('explains impossible requests', () => {
    expect(() => randomNumbers({ min: 5, max: 1 })).toThrowError(ToolError)
    expect(() => randomNumbers({ min: 1, max: 3, count: 4, unique: true })).toThrowError(/only 3/)
    expect(() => randomNumbers({ min: 1, max: 3, count: 0 })).toThrowError(ToolError)
    expect(() => randomNumbers({ min: 0.1, max: 0.2, decimals: 0 })).toThrowError(ToolError)
  })
})

describe('rollDice', () => {
  it('rolls groups and adds modifiers', () => {
    const roll = rollDice('3d6 + 2')
    expect(roll.groups[0]!.rolls).toHaveLength(3)
    for (const value of roll.groups[0]!.rolls) expect(value).toBeGreaterThanOrEqual(1)
    expect(roll.total).toBe(roll.groups[0]!.subtotal + 2)
    expect(roll.modifier).toBe(2)
  })

  it('handles d20, several groups and subtraction', () => {
    expect(rollDice('d20').groups[0]!.term).toBe('1d20')
    const roll = rollDice('2d4-1d4-1')
    expect(roll.groups).toHaveLength(2)
    expect(roll.groups[1]!.subtotal).toBeLessThan(0)
    expect(roll.total).toBe(roll.groups[0]!.subtotal + roll.groups[1]!.subtotal - 1)
  })

  it('rolls every face about equally', () => {
    const counts = new Array(6).fill(0) as number[]
    for (let round = 0; round < 6000; round++) counts[rollDice('d6').total - 1]!++
    for (const count of counts) expect(count).toBeGreaterThan(850)
  })

  it('rejects bad notation and silly sizes', () => {
    for (const bad of ['', 'abc', '2d', 'd1', '101d6', '1d1001', '5'])
      expect(() => rollDice(bad), bad).toThrowError(ToolError)
  })
})

describe('flipCoins and teams', () => {
  it('flips and counts coins', () => {
    const flips = flipCoins(1000)
    expect(flips.heads + flips.tails).toBe(1000)
    expect(flips.heads).toBeGreaterThan(400)
    expect(flips.heads).toBeLessThan(600)
    expect(() => flipCoins(0)).toThrowError(ToolError)
  })

  it('splits into balanced teams by count or by size', () => {
    const names = ['a', 'b', 'c', 'd', 'e', 'f', 'g']
    const byCount = splitIntoTeams(names, { teams: 3 })
    expect(byCount.map((team) => team.length).sort()).toEqual([2, 2, 3])
    expect(byCount.flat().sort()).toEqual(names)
    expect(splitIntoTeams(names, { size: 3 })).toHaveLength(3)
    expect(() => splitIntoTeams(['a'], { teams: 2 })).toThrowError(ToolError)
    expect(() => splitIntoTeams(names, { teams: 8 })).toThrowError(ToolError)
  })
})
