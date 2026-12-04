import { checkPasswordStrength } from './index'

describe('checkPasswordStrength', () => {
  it('scores a common password as very weak, with a warning', async () => {
    const result = await checkPasswordStrength('password123')
    expect(result.score).toBe(0)
    expect(result.label).toBe('very weak')
    expect(result.warning).not.toBe('')
    expect(result.crackTimes.fastOffline).toMatch(/less than|second/i)
  })

  it('scores a long random passphrase as very strong', async () => {
    const result = await checkPasswordStrength('violet-anchor-pebble-sunrise-ladder-ocean')
    expect(result.score).toBe(4)
    expect(result.label).toBe('very strong')
    expect(result.entropyBits).toBeGreaterThan(60)
  })

  it('catches keyboard patterns and gives suggestions', async () => {
    const result = await checkPasswordStrength('qwertyuiop')
    expect(result.score).toBeLessThanOrEqual(1)
    expect(result.suggestions.length).toBeGreaterThan(0)
  })

  it('lowers the score for personal words passed in', async () => {
    const plain = await checkPasswordStrength('zoltankovacs77')
    const personal = await checkPasswordStrength('zoltankovacs77', { userInputs: ['Zoltan Kovacs'] })
    expect(personal.guessesLog10).toBeLessThan(plain.guessesLog10)
  })

  it('handles the empty password', async () => {
    expect((await checkPasswordStrength('')).score).toBe(0)
  })
})
