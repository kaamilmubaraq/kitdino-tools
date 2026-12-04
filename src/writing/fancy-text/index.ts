/**
 * Fancy text: restyle plain letters with look-alike Unicode characters for bios and posts.
 * These are real characters, not fonts, so they paste anywhere. Screen readers may read them badly.
 */

export const FANCY_STYLES = [
  'bold',
  'italic',
  'bold-italic',
  'script',
  'bold-script',
  'fraktur',
  'double-struck',
  'sans',
  'sans-bold',
  'monospace',
  'circled',
  'squared',
  'small-caps',
  'upside-down',
  'strikethrough',
  'underline',
] as const

export type FancyStyle = (typeof FANCY_STYLES)[number]

const A = 'A'.codePointAt(0)!
const a = 'a'.codePointAt(0)!
const ZERO = '0'.codePointAt(0)!

interface Block {
  upper: number
  lower: number
  digit?: number
  /** Letters Unicode placed elsewhere (the "holes" in the Mathematical Alphanumeric block). */
  holes?: Record<string, number>
}

const BLOCKS: Partial<Record<FancyStyle, Block>> = {
  bold: { upper: 0x1d400, lower: 0x1d41a, digit: 0x1d7ce },
  italic: { upper: 0x1d434, lower: 0x1d44e, holes: { h: 0x210e } },
  'bold-italic': { upper: 0x1d468, lower: 0x1d482 },
  script: {
    upper: 0x1d49c,
    lower: 0x1d4b6,
    holes: {
      B: 0x212c,
      E: 0x2130,
      F: 0x2131,
      H: 0x210b,
      I: 0x2110,
      L: 0x2112,
      M: 0x2133,
      R: 0x211b,
      e: 0x212f,
      g: 0x210a,
      o: 0x2134,
    },
  },
  'bold-script': { upper: 0x1d4d0, lower: 0x1d4ea },
  fraktur: {
    upper: 0x1d504,
    lower: 0x1d51e,
    holes: { C: 0x212d, H: 0x210c, I: 0x2111, R: 0x211c, Z: 0x2128 },
  },
  'double-struck': {
    upper: 0x1d538,
    lower: 0x1d552,
    digit: 0x1d7d8,
    holes: { C: 0x2102, H: 0x210d, N: 0x2115, P: 0x2119, Q: 0x211a, R: 0x211d, Z: 0x2124 },
  },
  sans: { upper: 0x1d5a0, lower: 0x1d5ba, digit: 0x1d7e2 },
  'sans-bold': { upper: 0x1d5d4, lower: 0x1d5ee, digit: 0x1d7ec },
  monospace: { upper: 0x1d670, lower: 0x1d68a, digit: 0x1d7f6 },
  circled: { upper: 0x24b6, lower: 0x24d0 },
  squared: { upper: 0x1f130, lower: 0x1f130 },
}

const SMALL_CAPS = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'
const UPSIDE_DOWN_FROM = 'abcdefghijklmnopqrstuvwxyz0123456789.,!?()[]_\'"&'
const UPSIDE_DOWN_TO = "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz0ƖᄅƐㄣϛ9ㄥ86˙'¡¿)(][‾,„⅋"

const mapBlock = (char: string, block: Block): string => {
  const hole = block.holes?.[char]
  if (hole) return String.fromCodePoint(hole)
  const code = char.codePointAt(0)!
  if (code >= A && code <= A + 25) return String.fromCodePoint(block.upper + code - A)
  if (code >= a && code <= a + 25) return String.fromCodePoint(block.lower + code - a)
  if (code >= ZERO && code <= ZERO + 9) {
    if (block.digit) return String.fromCodePoint(block.digit + code - ZERO)
    return char
  }
  return char
}

/** Circled digits: ① to ⑨ and ⓪. */
const circledDigit = (char: string): string =>
  char === '0' ? '⓪' : String.fromCodePoint(0x2460 + Number(char) - 1)

/** Restyles `text`. Characters a style has no look-alike for (accents, emoji, other scripts) stay as they are. */
export const fancyText = (text: string, style: FancyStyle): string => {
  if (style === 'strikethrough') return [...text].map((char) => (char.trim() ? `${char}̶` : char)).join('')
  if (style === 'underline') return [...text].map((char) => (char.trim() ? `${char}̲` : char)).join('')
  if (style === 'small-caps') {
    return [...text]
      .map((char) => (/[a-z]/u.test(char) ? SMALL_CAPS[char.charCodeAt(0) - a]! : char))
      .join('')
  }
  if (style === 'upside-down') {
    return [...text.toLowerCase()]
      .reverse()
      .map((char) => {
        const index = UPSIDE_DOWN_FROM.indexOf(char)
        return index === -1 ? char : [...UPSIDE_DOWN_TO][index]!
      })
      .join('')
  }
  const block = BLOCKS[style]!
  return [...text]
    .map((char) => {
      if (style === 'circled' && /\d/u.test(char)) return circledDigit(char)
      if (style === 'squared') return mapBlock(char.toUpperCase(), block)
      return mapBlock(char, block)
    })
    .join('')
}
