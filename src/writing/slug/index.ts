/** URL slug generator: "Crème Brûlée, Please!" becomes "creme-brulee-please". */

export interface SlugOptions {
  /** Character between words. Default "-". */
  separator?: '-' | '_' | '.'
  /** Lowercase the slug. Default true. */
  lowercase?: boolean
  /** Cut the slug to this many characters, at a word boundary where possible. */
  maxLength?: number
  /** Keep letters from other alphabets (Greek, Cyrillic, CJK...) instead of dropping them. Default false. */
  keepUnicode?: boolean
}

/** Letters that do not break down into a base letter plus an accent. */
const SPECIAL_LETTERS: Record<string, string> = {
  ß: 'ss',
  æ: 'ae',
  Æ: 'AE',
  œ: 'oe',
  Œ: 'OE',
  ø: 'o',
  Ø: 'O',
  đ: 'd',
  Đ: 'D',
  ł: 'l',
  Ł: 'L',
  þ: 'th',
  Þ: 'Th',
  ð: 'd',
  ı: 'i',
}

/** Turns text into a slug. Returns an empty string when nothing usable is left. */
export const slugify = (text: string, options: SlugOptions = {}): string => {
  const { separator = '-', lowercase = true, maxLength, keepUnicode = false } = options
  const kept = keepUnicode ? /[^\p{L}\p{N}]+/gu : /[^a-zA-Z0-9]+/gu
  let slug = text
    .replace(/[ßæÆœŒøØđĐłŁþÞðı]/gu, (letter) => SPECIAL_LETTERS[letter] ?? letter)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/gu, '')
    .replace(/['’]/gu, '')
    .replace(kept, separator)
    .replace(new RegExp(`^[${separator}]+|[${separator}]+$`, 'gu'), '')
  if (lowercase) slug = slug.toLowerCase()
  if (maxLength !== undefined && slug.length > maxLength) {
    const cut = slug.slice(0, maxLength)
    const boundary = slug[maxLength] === separator ? maxLength : cut.lastIndexOf(separator)
    slug = (boundary > 0 ? cut.slice(0, boundary) : cut).replace(new RegExp(`[${separator}]+$`, 'u'), '')
  }
  return slug
}
