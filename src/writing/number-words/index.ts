/** Numbers and money amounts in English words: 1250 becomes "one thousand two hundred fifty". */
import { ToolError } from '../../shared/errors'

export interface WordsOptions {
  /** "first", "second", "third" instead of "one", "two", "three". Default false. */
  ordinal?: boolean
  /** British "and" after hundreds: "one hundred and five". Default false. */
  british?: boolean
}

const ONES = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
]
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
const SCALES = [
  '',
  'thousand',
  'million',
  'billion',
  'trillion',
  'quadrillion',
  'quintillion',
  'sextillion',
  'septillion',
]
/** The largest whole number supported: just under a thousand septillion (10^27). */
export const MAX_WORDS_VALUE = 10n ** 27n - 1n

const ORDINAL_ENDINGS: Record<string, string> = {
  one: 'first',
  two: 'second',
  three: 'third',
  five: 'fifth',
  eight: 'eighth',
  nine: 'ninth',
  twelve: 'twelfth',
}

/** Words for 1 to 999. */
const belowThousand = (n: number, british: boolean): string => {
  const hundreds = Math.floor(n / 100)
  const rest = n % 100
  const parts: string[] = []
  if (hundreds) parts.push(`${ONES[hundreds]} hundred`)
  if (rest) {
    if (hundreds && british) parts.push('and')
    parts.push(
      rest < 20 ? ONES[rest]! : `${TENS[Math.floor(rest / 10)]}${rest % 10 ? `-${ONES[rest % 10]}` : ''}`,
    )
  }
  return parts.join(' ')
}

const toOrdinal = (words: string): string => {
  const match = /^(.*?)([a-z]+)$/u.exec(words.replace(/-/gu, '- '))
  if (!match) return words
  const [, head = '', last = ''] = match
  const ordinal = ORDINAL_ENDINGS[last] ?? (last.endsWith('y') ? `${last.slice(0, -1)}ieth` : `${last}th`)
  return `${head}${ordinal}`.replace(/- /gu, '-')
}

const wholeToWords = (value: bigint, options: WordsOptions): string => {
  if (value === 0n) return options.ordinal ? 'zeroth' : 'zero'
  const groups: string[] = []
  for (let scale = 0, rest = value; rest > 0n; scale++, rest /= 1000n) {
    const group = Number(rest % 1000n)
    if (group) groups.unshift(`${belowThousand(group, options.british ?? false)} ${SCALES[scale]}`.trim())
  }
  const words = groups.join(' ')
  return options.ordinal ? toOrdinal(words) : words
}

/** Parses "1,234.50", "-7" or a bigint into sign, whole part and decimal digits. */
const parseNumber = (input: number | bigint | string) => {
  const text =
    typeof input === 'number'
      ? Number.isFinite(input)
        ? input.toFixed(20).replace(/\.?0+$/u, '')
        : ''
      : String(input)
  const match = /^\s*(-)?(\d[\d,]*)(?:\.(\d+))?\s*$/u.exec(text)
  if (!match) throw new ToolError('Enter a number such as 1250 or 3.14.', 'number-words-invalid')
  const whole = BigInt(match[2]!.replaceAll(',', ''))
  if (whole > MAX_WORDS_VALUE)
    throw new ToolError('That number is too large. The limit is just under 10^27.', 'number-words-too-large')
  return { negative: match[1] === '-', whole, decimals: match[3] ?? '' }
}

/** Writes a number in words. Decimals are read digit by digit: 3.14 is "three point one four". */
export const numberToWords = (input: number | bigint | string, options: WordsOptions = {}): string => {
  const { negative, whole, decimals } = parseNumber(input)
  const decimalWords = decimals ? ` point ${[...decimals].map((digit) => ONES[Number(digit)]).join(' ')}` : ''
  const words = wholeToWords(whole, decimals ? { ...options, ordinal: false } : options) + decimalWords
  return negative && (whole !== 0n || decimals) ? `minus ${words}` : words
}

export interface CurrencyNames {
  major: string
  minor: string
}

/** Names for common currencies. Plurals are used; a count of exactly one drops the final "s". */
export const CURRENCIES: Record<string, CurrencyNames> = {
  USD: { major: 'dollars', minor: 'cents' },
  EUR: { major: 'euros', minor: 'cents' },
  GBP: { major: 'pounds', minor: 'pence' },
  CAD: { major: 'dollars', minor: 'cents' },
  AUD: { major: 'dollars', minor: 'cents' },
  INR: { major: 'rupees', minor: 'paise' },
  JPY: { major: 'yen', minor: 'sen' },
}

const singular = (name: string): string =>
  name === 'pence' ? 'penny' : name === 'yen' ? name : name.replace(/s$/u, '')

/** "123.45" with `USD` becomes "one hundred twenty-three dollars and forty-five cents". */
export const amountToWords = (
  amount: number | string,
  currency: keyof typeof CURRENCIES | CurrencyNames = 'USD',
  options: WordsOptions = {},
): string => {
  const names = typeof currency === 'string' ? CURRENCIES[currency] : currency
  if (!names)
    throw new ToolError(`We do not have names for the currency ${String(currency)}.`, 'number-words-currency')
  const { negative, whole, decimals } = parseNumber(typeof amount === 'number' ? amount.toFixed(2) : amount)
  const cents = BigInt(`${decimals}00`.slice(0, 2))
  const parts = [`${wholeToWords(whole, options)} ${whole === 1n ? singular(names.major) : names.major}`]
  if (cents > 0n)
    parts.push(`${wholeToWords(cents, options)} ${cents === 1n ? singular(names.minor) : names.minor}`)
  return `${negative ? 'minus ' : ''}${parts.join(' and ')}`
}
