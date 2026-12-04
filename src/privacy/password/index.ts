import { ToolError } from '../../shared/errors'
import { secureRandomInt, secureRandomItem } from './secure-random'
import { PASSPHRASE_WORDS } from './words'

export {
  secureRandomBetween,
  secureRandomInt,
  secureRandomItem,
  secureRandomUnit,
  secureShuffle,
} from './secure-random'
export { PASSPHRASE_WORDS } from './words'

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const DIGITS = '0123456789'
const DEFAULT_SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?'
/** Characters people confuse when reading a password aloud or from paper. */
const AMBIGUOUS = 'Il1O0o|`\'"'

export const PASSWORD_LENGTH_RANGE = { min: 4, max: 256 } as const

export interface PasswordOptions {
  /** Number of characters. Default 16. */
  length?: number
  /** Default true. */
  lowercase?: boolean
  /** Default true. */
  uppercase?: boolean
  /** Default true. */
  digits?: boolean
  /** Default true. */
  symbols?: boolean
  /** Leave out look-alike characters such as `l`, `1`, `I`, `O` and `0`. Default false. */
  excludeAmbiguous?: boolean
  /** Extra characters that must never appear. */
  excludeCharacters?: string
  /** Replace the default symbol set. */
  symbolCharacters?: string
}

/** The character groups a password draws from, after exclusions. Empty groups are dropped. */
export function passwordCharacterSets(options: PasswordOptions = {}): string[] {
  const {
    lowercase = true,
    uppercase = true,
    digits = true,
    symbols = true,
    excludeAmbiguous = false,
    excludeCharacters = '',
    symbolCharacters = DEFAULT_SYMBOLS,
  } = options
  const banned = new Set([...excludeCharacters, ...(excludeAmbiguous ? AMBIGUOUS : '')])
  const wanted = [
    lowercase && LOWERCASE,
    uppercase && UPPERCASE,
    digits && DIGITS,
    symbols && symbolCharacters,
  ]
  return wanted
    .filter((set): set is string => typeof set === 'string')
    .map((set) => [...new Set(set)].filter((character) => !banned.has(character)).join(''))
    .filter((set) => set.length > 0)
}

/** Number of bits of entropy of a password made with these options (uniform random characters). */
export function passwordEntropyBits(options: PasswordOptions = {}): number {
  const poolSize = new Set(passwordCharacterSets(options).join('')).size
  if (poolSize === 0) return 0
  return (options.length ?? 16) * Math.log2(poolSize)
}

/**
 * Generates a random password with `crypto.getRandomValues`.
 * Every character is chosen uniformly (no modulo bias), and the password always
 * contains at least one character from each selected group.
 */
export function generatePassword(options: PasswordOptions = {}): string {
  const length = options.length ?? 16
  if (!Number.isInteger(length) || length < PASSWORD_LENGTH_RANGE.min || length > PASSWORD_LENGTH_RANGE.max) {
    throw new ToolError(
      `Choose a length from ${PASSWORD_LENGTH_RANGE.min} to ${PASSWORD_LENGTH_RANGE.max} characters.`,
      'password-length',
    )
  }
  const sets = passwordCharacterSets(options)
  if (sets.length === 0) {
    throw new ToolError('Pick at least one kind of character to use.', 'password-no-characters')
  }
  if (length < sets.length) {
    throw new ToolError(
      `A ${length}-character password cannot use ${sets.length} kinds of character.`,
      'password-too-short',
    )
  }
  const pool = [...new Set(sets.join(''))]
  // Drawing uniformly and retrying until every group appears keeps all valid passwords equally likely.
  for (let attempt = 0; attempt < 10_000; attempt++) {
    const password = Array.from({ length }, () => pool[secureRandomInt(pool.length)]!).join('')
    if (sets.every((set) => [...set].some((character) => password.includes(character)))) return password
  }
  throw new ToolError(
    'Could not build a password with those rules. Try a longer length.',
    'password-unsatisfiable',
  )
}

export interface PassphraseOptions {
  /** Number of words. Default 5. */
  words?: number
  /** Text between words. Default `-`. */
  separator?: string
  /** Capitalise each word. Default false. */
  capitalize?: boolean
  /** Add a random number from 0 to 99 after one random word. Default false. */
  includeNumber?: boolean
}

/** Bits of entropy of a passphrase made with these options. */
export function passphraseEntropyBits(options: PassphraseOptions = {}): number {
  const { words = 5, includeNumber = false } = options
  return words * Math.log2(PASSPHRASE_WORDS.length) + (includeNumber ? Math.log2(100 * words) : 0)
}

/** Generates a passphrase of random common words, for example `maple-tiger-ocean-lamp-river`. */
export function generatePassphrase(options: PassphraseOptions = {}): string {
  const { words = 5, separator = '-', capitalize = false, includeNumber = false } = options
  if (!Number.isInteger(words) || words < 3 || words > 20) {
    throw new ToolError('Choose from 3 to 20 words.', 'passphrase-words')
  }
  const chosen = Array.from({ length: words }, () => secureRandomItem(PASSPHRASE_WORDS)).map((word) =>
    capitalize ? word.charAt(0).toUpperCase() + word.slice(1) : word,
  )
  if (includeNumber) chosen[secureRandomInt(words)] += String(secureRandomInt(100))
  return chosen.join(separator)
}

export type TokenFormat = 'hex' | 'base64' | 'base64url' | 'alphanumeric'

export interface TokenOptions {
  /** Size of the secret in bytes of randomness, 8 to 128. Default 32. */
  bytes?: number
  /** Default `hex`. */
  format?: TokenFormat
  /** Text put in front, such as `sk_live_`. It does not count towards the size. */
  prefix?: string
}

const ALPHANUMERIC = DIGITS + UPPERCASE + LOWERCASE

/** Generates a random API key or secret. */
export function generateToken(options: TokenOptions = {}): string {
  const { bytes = 32, format = 'hex', prefix = '' } = options
  if (!Number.isInteger(bytes) || bytes < 8 || bytes > 128) {
    throw new ToolError('Choose a size from 8 to 128 bytes.', 'token-size')
  }
  if (format === 'alphanumeric') {
    // Same strength as `bytes` of randomness, rounded up to whole characters.
    const characters = Math.ceil((bytes * 8) / Math.log2(ALPHANUMERIC.length))
    return (
      prefix +
      Array.from({ length: characters }, () => ALPHANUMERIC[secureRandomInt(ALPHANUMERIC.length)]!).join('')
    )
  }
  const random = crypto.getRandomValues(new Uint8Array(bytes))
  if (format === 'hex')
    return prefix + Array.from(random, (byte) => byte.toString(16).padStart(2, '0')).join('')
  const base64 = btoa(String.fromCharCode(...random))
  return (
    prefix +
    (format === 'base64' ? base64 : base64.replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, ''))
  )
}
