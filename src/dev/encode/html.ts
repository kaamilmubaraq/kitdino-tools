/** Latin-1 entity names in code point order, starting at U+00A0. */
const LATIN1_NAMES = (
  'nbsp iexcl cent pound curren yen brvbar sect uml copy ordf laquo not shy reg macr deg plusmn sup2 sup3 acute ' +
  'micro para middot cedil sup1 ordm raquo frac14 frac12 frac34 iquest Agrave Aacute Acirc Atilde Auml Aring ' +
  'AElig Ccedil Egrave Eacute Ecirc Euml Igrave Iacute Icirc Iuml ETH Ntilde Ograve Oacute Ocirc Otilde Ouml ' +
  'times Oslash Ugrave Uacute Ucirc Uuml Yacute THORN szlig agrave aacute acirc atilde auml aring aelig ccedil ' +
  'egrave eacute ecirc euml igrave iacute icirc iuml eth ntilde ograve oacute ocirc otilde ouml divide oslash ' +
  'ugrave uacute ucirc uuml yacute thorn yuml'
).split(' ')

/** Named entities this tool understands. Others are left as written. */
const NAMED_ENTITIES: ReadonlyMap<string, number> = new Map<string, number>([
  ['quot', 34],
  ['amp', 38],
  ['apos', 39],
  ['lt', 60],
  ['gt', 62],
  ...LATIN1_NAMES.map((name, index): [string, number] => [name, 0xa0 + index]),
  ['ndash', 0x2013],
  ['mdash', 0x2014],
  ['lsquo', 0x2018],
  ['rsquo', 0x2019],
  ['sbquo', 0x201a],
  ['ldquo', 0x201c],
  ['rdquo', 0x201d],
  ['bdquo', 0x201e],
  ['dagger', 0x2020],
  ['Dagger', 0x2021],
  ['bull', 0x2022],
  ['hellip', 0x2026],
  ['permil', 0x2030],
  ['prime', 0x2032],
  ['Prime', 0x2033],
  ['lsaquo', 0x2039],
  ['rsaquo', 0x203a],
  ['euro', 0x20ac],
  ['trade', 0x2122],
  ['larr', 0x2190],
  ['uarr', 0x2191],
  ['rarr', 0x2192],
  ['darr', 0x2193],
  ['harr', 0x2194],
  ['infin', 0x221e],
  ['ne', 0x2260],
  ['le', 0x2264],
  ['ge', 0x2265],
  ['hearts', 0x2665],
])

const NAME_BY_CODE_POINT = new Map([...NAMED_ENTITIES].map(([name, code]) => [code, name]))

export interface HtmlEncodeOptions {
  /** Also write every non-ASCII character as an entity (`é` becomes `&eacute;`). Default false. */
  escapeNonAscii?: boolean
}

/** Escapes `& < > " '` (and optionally non-ASCII characters) so text is safe inside HTML. */
export function encodeHtml(text: string, options: HtmlEncodeOptions = {}): string {
  const specials: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }
  const escaped = text.replace(/[&<>"']/g, (character) => specials[character]!)
  if (!options.escapeNonAscii) return escaped
  return escaped.replace(/\P{ASCII}/gu, (character) => {
    const codePoint = character.codePointAt(0)!
    const name = NAME_BY_CODE_POINT.get(codePoint)
    return name ? `&${name};` : `&#${codePoint};`
  })
}

/** Turns named (`&amp;`), decimal (`&#38;`) and hex (`&#x26;`) entities back into characters. */
export function decodeHtml(text: string): string {
  return text.replace(
    /&(?:#(\d{1,7})|#[xX]([0-9a-fA-F]{1,6})|([A-Za-z][A-Za-z0-9]*));/g,
    (whole, decimal, hex, name) => {
      const codePoint: number | undefined = decimal
        ? Number(decimal)
        : hex
          ? parseInt(hex, 16)
          : NAMED_ENTITIES.get(name as string)
      if (codePoint === undefined) return whole
      const isValid = codePoint > 0 && codePoint <= 0x10ffff && !(codePoint >= 0xd800 && codePoint <= 0xdfff)
      return String.fromCodePoint(isValid ? codePoint : 0xfffd)
    },
  )
}
