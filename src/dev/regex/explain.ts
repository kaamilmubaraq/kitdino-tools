export interface RegexPart {
  /** The piece of the pattern, exactly as written. */
  token: string
  /** What it does, in plain English. */
  meaning: string
  /** How many groups deep it sits, for indenting the list. */
  depth: number
}

const ESCAPES: Record<string, string> = {
  d: 'any digit (0-9)',
  D: 'any character that is not a digit',
  w: 'any letter, digit or underscore',
  W: 'any character that is not a letter, digit or underscore',
  s: 'any whitespace (space, tab, line break)',
  S: 'any character that is not whitespace',
  b: 'a word boundary (the edge between a word and a non-word character)',
  B: 'a position that is not a word boundary',
  n: 'a line break',
  r: 'a carriage return',
  t: 'a tab',
  f: 'a form feed',
  v: 'a vertical tab',
  '0': 'a null character',
}

const GROUP_OPENERS: [string, string][] = [
  ['(?:', 'a group that does not capture'],
  ['(?=', 'a lookahead: what follows must match, but is not part of the result'],
  ['(?!', 'a negative lookahead: what follows must not match'],
  ['(?<=', 'a lookbehind: what comes before must match'],
  ['(?<!', 'a negative lookbehind: what comes before must not match'],
]

function describeEscape(escapeText: string): string {
  const letter = escapeText[1]!
  if (ESCAPES[letter]) return `Matches ${ESCAPES[letter]}.`
  if (/^\\[1-9]/.test(escapeText)) return `Matches the same text as capture group ${escapeText.slice(1)} did.`
  if (letter === 'k') return `Matches the same text as the group named ${escapeText.slice(3, -1)} did.`
  if (letter === 'u' || letter === 'x')
    return `Matches the character with code ${escapeText.slice(2).replace(/[{}]/g, '')}.`
  if (letter === 'p' || letter === 'P')
    return `Matches any character ${letter === 'p' ? 'with' : 'without'} the Unicode property ${escapeText.slice(3, -1)}.`
  return `Matches the character "${letter}" literally.`
}

function describeQuantifier(quantifier: string): string {
  const lazy = quantifier.endsWith('?') && quantifier.length > 1
  const core = lazy ? quantifier.slice(0, -1) : quantifier
  let amount: string
  if (core === '*') amount = 'zero or more times'
  else if (core === '+') amount = 'one or more times'
  else if (core === '?') amount = 'zero or one time (optional)'
  else {
    const [low, high] = core.slice(1, -1).split(',')
    amount = !core.includes(',')
      ? `exactly ${low} times`
      : high
        ? `${low} to ${high} times`
        : `${low} or more times`
  }
  return `The thing before it repeats ${amount}${lazy ? ', matching as little as possible' : ', matching as much as possible'}.`
}

/** Breaks a pattern into parts with a plain-English meaning for each. Good for learning; not a full regex grammar. */
export function explainRegex(pattern: string): RegexPart[] {
  const parts: RegexPart[] = []
  let depth = 0
  let groupNumber = 0
  let literal = ''
  const push = (token: string, meaning: string, at = depth) => parts.push({ token, meaning, depth: at })
  const flushLiteral = () => {
    if (literal) push(literal, `Matches the text "${literal}".`)
    literal = ''
  }

  for (let i = 0; i < pattern.length; ) {
    const rest = pattern.slice(i)
    const character = rest[0]!
    const quantifier = /^(?:[*+?]|\{\d+(?:,\d*)?\})\??/.exec(rest)
    if (quantifier) {
      // A quantifier applies to the last literal character only, so split it off first.
      if (literal.length > 1) {
        const last = literal.slice(-1)
        literal = literal.slice(0, -1)
        flushLiteral()
        literal = last
      }
      flushLiteral()
      push(quantifier[0], describeQuantifier(quantifier[0]))
      i += quantifier[0].length
      continue
    }
    if (/^[\w\s-]$/.test(character) || /[^\\()[\]{}|.^$*+?]/.test(character)) {
      literal += character
      i++
      continue
    }
    flushLiteral()
    if (character === '\\') {
      const escapeText =
        /^\\(?:u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[pP]\{[^}]*\}|k<[^>]*>|[1-9]\d*|.)/.exec(
          rest,
        )![0]
      push(escapeText, describeEscape(escapeText))
      i += escapeText.length
    } else if (character === '[') {
      const set = /^\[(?:\\.|[^\]\\])*\]?/.exec(rest)![0]
      const negated = set[1] === '^'
      push(
        set,
        `Matches ${negated ? 'any one character except' : 'any one character from'}: ${set.slice(negated ? 2 : 1, set.endsWith(']') ? -1 : undefined)}.`,
      )
      i += set.length
    } else if (character === '(') {
      const named = /^\(\?<([A-Za-z_$][\w$]*)>/.exec(rest)
      const opener = GROUP_OPENERS.find(([start]) => rest.startsWith(start))
      if (opener) {
        push(opener[0], `Starts ${opener[1]}.`)
        i += opener[0].length
      } else if (named) {
        groupNumber++
        push(named[0], `Starts capture group ${groupNumber}, named "${named[1]}".`)
        i += named[0].length
      } else {
        groupNumber++
        push('(', `Starts capture group ${groupNumber}.`)
        i++
      }
      depth++
    } else if (character === ')') {
      depth = Math.max(depth - 1, 0)
      push(')', 'Ends the group.')
      i++
    } else if (character === '|') {
      push('|', 'Or: matches what is on either side.')
      i++
    } else if (character === '.') {
      push('.', 'Matches any single character (except a line break, unless the s flag is on).')
      i++
    } else if (character === '^') {
      push('^', 'Start of the text (or of each line with the m flag).')
      i++
    } else if (character === '$') {
      push('$', 'End of the text (or of each line with the m flag).')
      i++
    } else {
      literal += character
      i++
    }
  }
  flushLiteral()
  return parts
}
