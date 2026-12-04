import { ToolError } from '../../shared/errors'
import {
  generatePassphrase,
  generatePassword,
  generateToken,
  PASSPHRASE_WORDS,
  passphraseEntropyBits,
  passwordCharacterSets,
  passwordEntropyBits,
  secureRandomBetween,
  secureRandomInt,
  secureShuffle,
} from './index'

describe('secure random helpers', () => {
  it('draws unbiased integers', () => {
    const counts = new Array(3).fill(0) as number[]
    for (let round = 0; round < 6000; round++) counts[secureRandomInt(3)]!++
    for (const count of counts) expect(count).toBeGreaterThan(1800)
    expect(secureRandomInt(1)).toBe(0)
  })

  it('handles inclusive ranges, including very wide ones', () => {
    for (let round = 0; round < 100; round++) {
      const value = secureRandomBetween(-2, 2)
      expect(value).toBeGreaterThanOrEqual(-2)
      expect(value).toBeLessThanOrEqual(2)
    }
    const wide = secureRandomBetween(0, 2 ** 40)
    expect(wide).toBeGreaterThanOrEqual(0)
    expect(wide).toBeLessThanOrEqual(2 ** 40)
    expect(() => secureRandomBetween(5, 1)).toThrowError(RangeError)
    expect(() => secureRandomInt(0)).toThrowError(RangeError)
  })

  it('shuffles without losing items', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8]
    expect(secureShuffle(items).sort()).toEqual(items)
    expect(items).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })
})

describe('generatePassword', () => {
  it('makes a 16 character password with every group by default', () => {
    for (let round = 0; round < 50; round++) {
      const password = generatePassword()
      expect(password).toHaveLength(16)
      expect(password).toMatch(/[a-z]/)
      expect(password).toMatch(/[A-Z]/)
      expect(password).toMatch(/\d/)
      expect(password).toMatch(/[^a-zA-Z0-9]/)
    }
  })

  it('honours length, groups and exclusions', () => {
    expect(generatePassword({ length: 40, uppercase: false, symbols: false, digits: false })).toMatch(
      /^[a-z]{40}$/,
    )
    expect(generatePassword({ length: 200, symbols: false, excludeAmbiguous: true })).not.toMatch(/[Il1O0o]/)
    expect(generatePassword({ length: 100, excludeCharacters: 'aeiouAEIOU' })).not.toMatch(/[aeiouAEIOU]/)
    expect(generatePassword({ length: 50, lowercase: false, uppercase: false, symbols: false })).toMatch(
      /^\d{50}$/,
    )
    expect(generatePassword({ length: 30, digits: false, symbolCharacters: '#' })).toMatch(/#/)
  })

  it('uses every character of the pool about equally (no modulo bias)', () => {
    const counts = new Map<string, number>()
    for (let round = 0; round < 400; round++) {
      for (const character of generatePassword({ length: 100, uppercase: false, symbols: false })) {
        counts.set(character, (counts.get(character) ?? 0) + 1)
      }
    }
    expect(counts.size).toBe(36)
    const expected = 40_000 / 36
    for (const count of counts.values()) expect(Math.abs(count - expected) / expected).toBeLessThan(0.15)
  })

  it('works at the shortest length with all four groups', () => {
    for (let round = 0; round < 20; round++)
      expect(generatePassword({ length: 4 })).toMatch(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{4}$/,
      )
  })

  it('explains bad settings', () => {
    expect(() => generatePassword({ length: 3 })).toThrowError(ToolError)
    expect(() => generatePassword({ length: 300 })).toThrowError(ToolError)
    expect(() =>
      generatePassword({ lowercase: false, uppercase: false, digits: false, symbols: false }),
    ).toThrowError(/at least one/)
    expect(() => generatePassword({ length: 4, symbolCharacters: '' })).not.toThrow()
    expect(() => generatePassword({ length: 1 })).toThrowError(ToolError)
  })

  it('drops groups that exclusions empty out, and reports entropy', () => {
    expect(
      passwordCharacterSets({
        lowercase: false,
        uppercase: false,
        symbols: false,
        digits: true,
        excludeCharacters: '0123456789',
      }),
    ).toEqual([])
    expect(passwordEntropyBits({ length: 10, uppercase: false, symbols: false, digits: false })).toBeCloseTo(
      10 * Math.log2(26),
      6,
    )
  })
})

describe('generatePassphrase', () => {
  it('has unique, clean words', () => {
    expect(new Set(PASSPHRASE_WORDS).size).toBe(PASSPHRASE_WORDS.length)
    expect(PASSPHRASE_WORDS.length).toBeGreaterThan(1000)
    for (const word of PASSPHRASE_WORDS) expect(word).toMatch(/^[a-z]{3,7}$/)
  })

  it('builds the phrase with options', () => {
    expect(generatePassphrase()).toMatch(/^[a-z]+(-[a-z]+){4}$/)
    expect(generatePassphrase({ words: 3, separator: ' ', capitalize: true })).toMatch(
      /^[A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+$/,
    )
    expect(generatePassphrase({ words: 4, includeNumber: true })).toMatch(/\d/)
  })

  it('reports entropy and rejects bad word counts', () => {
    expect(passphraseEntropyBits({ words: 5 })).toBeCloseTo(5 * Math.log2(PASSPHRASE_WORDS.length), 6)
    expect(passphraseEntropyBits({ words: 5, includeNumber: true })).toBeGreaterThan(
      passphraseEntropyBits({ words: 5 }),
    )
    expect(() => generatePassphrase({ words: 2 })).toThrowError(ToolError)
    expect(() => generatePassphrase({ words: 21 })).toThrowError(ToolError)
  })
})

describe('generateToken', () => {
  it('makes tokens in each format', () => {
    expect(generateToken()).toMatch(/^[0-9a-f]{64}$/)
    expect(generateToken({ bytes: 16, format: 'base64' })).toMatch(/^[A-Za-z0-9+/]{22}==$/)
    expect(generateToken({ bytes: 16, format: 'base64url' })).toMatch(/^[A-Za-z0-9_-]{22}$/)
    expect(generateToken({ bytes: 16, format: 'alphanumeric' })).toMatch(/^[A-Za-z0-9]{22}$/)
    expect(generateToken({ bytes: 8, prefix: 'sk_test_' })).toMatch(/^sk_test_[0-9a-f]{16}$/)
  })

  it('never repeats and rejects silly sizes', () => {
    expect(generateToken()).not.toBe(generateToken())
    expect(() => generateToken({ bytes: 4 })).toThrowError(ToolError)
    expect(() => generateToken({ bytes: 129 })).toThrowError(ToolError)
  })
})
