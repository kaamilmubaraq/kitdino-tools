import { secureRandomBetween, secureRandomInt, secureRandomUnit, secureShuffle } from '../../privacy/password'
import { ToolError } from '../../shared/errors'

/** Splits pasted text into entries: one per line, or comma-separated when it is a single line. */
export function parseEntries(text: string, options: { unique?: boolean } = {}): string[] {
  const lines = text.split(/\r?\n/)
  const parts = lines.filter((line) => line.trim() !== '').length === 1 ? lines.join(',').split(',') : lines
  const entries = parts.map((part) => part.trim()).filter(Boolean)
  return options.unique ? [...new Set(entries)] : entries
}

/** Picks `count` entries at random. Without repeats by default. */
export function pickRandom<T>(items: readonly T[], count = 1, options: { repeats?: boolean } = {}): T[] {
  if (items.length === 0) throw new ToolError('Add at least one entry to pick from.', 'random-empty')
  if (!Number.isInteger(count) || count < 1)
    throw new ToolError('Choose how many to pick (1 or more).', 'random-count')
  if (options.repeats) return Array.from({ length: count }, () => items[secureRandomInt(items.length)]!)
  if (count > items.length) {
    throw new ToolError(
      `You asked for ${count} but there are only ${items.length} entries. Allow repeats or lower the number.`,
      'random-count',
    )
  }
  return secureShuffle(items).slice(0, count)
}

export interface WheelEntry {
  label: string
  /** Relative chance, more than 0. Default 1. */
  weight?: number
}

export interface WheelSpin {
  winnerIndex: number
  winner: string
  /** Total clockwise rotation to animate, in degrees. The pointer is at the top (0 degrees). */
  rotationDegrees: number
  /** Where each slice sits on the wheel before it turns, clockwise from the top. */
  slices: { label: string; startDegrees: number; endDegrees: number }[]
}

/** Lays out the slices of a wheel; slices are equal unless entries carry weights. */
export function layoutWheel(entries: readonly (string | WheelEntry)[]): WheelSpin['slices'] {
  const normalized = entries.map((entry) =>
    typeof entry === 'string'
      ? { label: entry, weight: 1 }
      : { label: entry.label, weight: entry.weight ?? 1 },
  )
  if (normalized.length < 2) throw new ToolError('A wheel needs at least two entries.', 'wheel-entries')
  if (normalized.some((entry) => !(entry.weight > 0)))
    throw new ToolError('Every weight must be more than 0.', 'wheel-weight')
  const total = normalized.reduce((sum, entry) => sum + entry.weight, 0)
  let angle = 0
  return normalized.map((entry) => {
    const startDegrees = angle
    angle += (entry.weight / total) * 360
    return { label: entry.label, startDegrees, endDegrees: angle }
  })
}

/**
 * Picks the winner first, with crypto randomness, then works out how far the wheel must turn
 * so the pointer ends inside that slice. The animation is for show; the result is already fair.
 */
export function spinWheel(
  entries: readonly (string | WheelEntry)[],
  options: { turns?: number } = {},
): WheelSpin {
  const slices = layoutWheel(entries)
  // A random point on the circle lands in a slice with chance proportional to its size.
  const point = secureRandomUnit() * 360
  const winnerIndex = slices.findIndex((slice) => point < slice.endDegrees)
  const winner = slices[winnerIndex === -1 ? slices.length - 1 : winnerIndex]!
  const index = slices.indexOf(winner)
  // Keep 10% of the slice away from each edge so the pointer never sits on a line.
  const span = winner.endDegrees - winner.startDegrees
  const landing = winner.startDegrees + span * (0.1 + 0.8 * secureRandomUnit())
  const turns = options.turns ?? 5
  return { winnerIndex: index, winner: winner.label, rotationDegrees: turns * 360 + (360 - landing), slices }
}

export interface RandomNumberOptions {
  min: number
  max: number
  /** How many numbers. Default 1, at most 10,000. */
  count?: number
  /** Never repeat a number. Default false. */
  unique?: boolean
  /** Digits after the decimal point. Default 0 (whole numbers). */
  decimals?: number
}

/** Random numbers in a range, both ends included. */
export function randomNumbers(options: RandomNumberOptions): number[] {
  const { min, max, count = 1, unique = false, decimals = 0 } = options
  if (!Number.isFinite(min) || !Number.isFinite(max) || max < min)
    throw new ToolError('The smallest number must not be bigger than the largest.', 'random-range')
  if (!Number.isInteger(count) || count < 1 || count > 10_000)
    throw new ToolError('Choose a count from 1 to 10,000.', 'random-count')
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 6)
    throw new ToolError('Choose 0 to 6 decimal places.', 'random-decimals')
  const scale = 10 ** decimals
  const low = Math.ceil(min * scale)
  const high = Math.floor(max * scale)
  if (high < low)
    throw new ToolError('There is no number with that many decimals between the two limits.', 'random-range')
  if (high - low + 1 > 2 ** 52) throw new ToolError('That range is too wide.', 'random-range')
  const size = high - low + 1
  if (unique && count > size)
    throw new ToolError(
      `There are only ${size} different numbers in that range, so ${count} unique ones are not possible.`,
      'random-unique',
    )
  const values: number[] = []
  if (unique) {
    const seen = new Set<number>()
    // Small ranges: draw from a shuffled list. Big ranges: redraw on repeats (rare).
    if (size <= 100_000) {
      for (const value of secureShuffle(Array.from({ length: size }, (_, index) => low + index)).slice(
        0,
        count,
      ))
        values.push(value)
    } else {
      while (values.length < count) {
        const value = secureRandomBetween(low, high)
        if (!seen.has(value)) {
          seen.add(value)
          values.push(value)
        }
      }
    }
  } else {
    for (let index = 0; index < count; index++) values.push(secureRandomBetween(low, high))
  }
  return values.map((value) => value / scale)
}

export interface DiceRoll {
  notation: string
  total: number
  /** One entry per dice group in the notation, such as `2d6`. */
  groups: { term: string; rolls: number[]; subtotal: number }[]
  /** The fixed number added or subtracted. */
  modifier: number
}

/** Rolls dice written as `d20`, `2d6+3` or `3d8+1d4-2`. */
export function rollDice(notation: string): DiceRoll {
  const text = notation.replace(/\s+/g, '').toLowerCase()
  if (!/^[+-]?(\d*d\d+|\d+)([+-](\d*d\d+|\d+))*$/.test(text)) {
    throw new ToolError('Write dice like d20, 2d6 or 3d8+2. Use + or - between parts.', 'dice-notation')
  }
  const groups: DiceRoll['groups'] = []
  let modifier = 0
  for (const [, sign, body] of text.matchAll(/([+-]?)(\d*d\d+|\d+)/g)) {
    const direction = sign === '-' ? -1 : 1
    const dice = /^(\d*)d(\d+)$/.exec(body!)
    if (!dice) {
      modifier += direction * Number(body)
      continue
    }
    const count = dice[1] === '' ? 1 : Number(dice[1])
    const sides = Number(dice[2])
    if (count < 1 || count > 100) throw new ToolError('Roll from 1 to 100 dice at a time.', 'dice-count')
    if (sides < 2 || sides > 1000) throw new ToolError('Dice need from 2 to 1000 sides.', 'dice-sides')
    const rolls = Array.from({ length: count }, () => secureRandomBetween(1, sides))
    groups.push({
      term: `${sign === '-' ? '-' : ''}${count}d${sides}`,
      rolls,
      subtotal: direction * rolls.reduce((sum, roll) => sum + roll, 0),
    })
  }
  if (groups.length === 0) throw new ToolError('Include at least one die, like d6.', 'dice-notation')
  return {
    notation: text,
    total: groups.reduce((sum, group) => sum + group.subtotal, 0) + modifier,
    groups,
    modifier,
  }
}

export interface CoinFlips {
  results: ('heads' | 'tails')[]
  heads: number
  tails: number
}

/** Flips a fair coin `count` times (1 to 1,000). */
export function flipCoins(count = 1): CoinFlips {
  if (!Number.isInteger(count) || count < 1 || count > 1000)
    throw new ToolError('Flip from 1 to 1,000 coins.', 'coin-count')
  const results = Array.from(
    { length: count },
    () => (secureRandomInt(2) === 0 ? 'heads' : 'tails') as 'heads' | 'tails',
  )
  const heads = results.filter((result) => result === 'heads').length
  return { results, heads, tails: count - heads }
}

/** Shuffles people into teams of nearly equal size. Give either `teams` (how many) or `size` (people per team). */
export function splitIntoTeams(
  names: readonly string[],
  options: { teams: number } | { size: number },
): string[][] {
  if (names.length < 2) throw new ToolError('Add at least two names to split.', 'teams-names')
  const teamCount = 'teams' in options ? options.teams : Math.ceil(names.length / options.size)
  if (!Number.isInteger(teamCount) || teamCount < 1 || teamCount > names.length) {
    throw new ToolError(`Choose between 1 and ${names.length} teams.`, 'teams-count')
  }
  const teams: string[][] = Array.from({ length: teamCount }, () => [])
  secureShuffle(names).forEach((name, index) => {
    teams[index % teamCount]!.push(name)
  })
  return teams
}
