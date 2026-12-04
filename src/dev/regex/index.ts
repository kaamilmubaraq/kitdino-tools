import { ToolError } from '../../shared/errors'
import { locate } from '../json/parse'

export type { RegexPart } from './explain'
export { explainRegex } from './explain'
export type { SafeRegexOptions } from './web'
export { testRegexSafely } from './web'

export interface RegexGroup {
  /** 1 for the first capture group. */
  number: number
  /** Name of a `(?<name>...)` group. */
  name: string | undefined
  /** Captured text, or `undefined` when the group did not take part. */
  text: string | undefined
  start: number | undefined
  end: number | undefined
}

export interface RegexMatch {
  text: string
  /** Offset where the match starts. */
  index: number
  /** Offset just after the match. */
  end: number
  /** 1-based. */
  line: number
  /** 1-based. */
  column: number
  groups: RegexGroup[]
}

export interface RegexTestOptions {
  /** Stop after this many matches. Default 1000. */
  maxMatches?: number
  /** Stop looking for more matches after this long (checked between matches). Default 500 ms. */
  timeBudgetMs?: number
}

export interface RegexTestResult {
  matches: RegexMatch[]
  /** Why the list ended early, if it did. */
  stoppedBecause: 'max-matches' | 'time' | undefined
  /** A warning when the pattern looks like it can backtrack badly. */
  risk: string | undefined
}

const VALID_FLAGS = 'dgimsuvy'

/** Builds a RegExp, turning engine errors into messages a student understands. */
export function compileRegex(pattern: string, flags = ''): RegExp {
  const unknown = [...flags].find((flag) => !VALID_FLAGS.includes(flag))
  if (unknown)
    throw new ToolError(
      `"${unknown}" is not a regex flag. Valid flags: ${[...VALID_FLAGS].join(' ')}.`,
      'regex-flag',
    )
  if (new Set(flags).size !== flags.length)
    throw new ToolError('Each flag can be used only once.', 'regex-flag')
  if (pattern === '') throw new ToolError('Type a pattern to search for.', 'regex-empty')
  try {
    return new RegExp(pattern, flags)
  } catch (cause) {
    const reason = String((cause as Error).message).replace(/^Invalid regular expression: \/.*\/[a-z]*: /, '')
    throw new ToolError(`This pattern is not valid: ${reason}.`, 'regex-syntax', { cause })
  }
}

/** Names of the capture groups in order; `undefined` for unnamed ones. */
export function captureGroupNames(pattern: string): (string | undefined)[] {
  const names: (string | undefined)[] = []
  let inClass = false
  for (let i = 0; i < pattern.length; i++) {
    const character = pattern[i]
    if (character === '\\') i++
    else if (inClass) inClass = character !== ']'
    else if (character === '[') inClass = true
    else if (character === '(') {
      if (pattern[i + 1] !== '?') names.push(undefined)
      else {
        const named = /^\(\?<([A-Za-z_$][\w$]*)>/.exec(pattern.slice(i))
        if (named) names.push(named[1])
      }
    }
  }
  return names
}

/** A short warning if the pattern has a shape known to cause catastrophic backtracking, such as `(a+)+`. */
export function findBacktrackingRisk(pattern: string): string | undefined {
  const nestedQuantifier = /\((?:[^()\\]|\\.)*(?:[+*]|\{\d+,\d*\})(?:[^()\\]|\\.)*\)(?:[+*]|\{\d+,\d*\})/
  const quantifiedAlternation = /\((?:[^()\\]|\\.)*\|(?:[^()\\]|\\.)*\)(?:[+*]|\{\d+,\d*\})/
  if (nestedQuantifier.test(pattern)) {
    return 'A repeated group contains its own repeat, like (a+)+. On some text this can take extremely long.'
  }
  if (quantifiedAlternation.test(pattern)) {
    return 'A repeated group with choices, like (a|ab)*, can take very long when the options overlap.'
  }
  return undefined
}

/** Finds every match of a pattern in a text, with capture groups and line/column positions. */
export function testRegex(
  pattern: string,
  flags: string,
  text: string,
  options: RegexTestOptions = {},
): RegexTestResult {
  const { maxMatches = 1000, timeBudgetMs = 500 } = options
  compileRegex(pattern, flags) // checks the pattern and the flags as typed
  // Scan globally and ask for group positions, whatever the person typed.
  const regex = compileRegex(pattern, [...new Set(`${flags}gd`)].join(''))
  const names = captureGroupNames(pattern)
  const started = Date.now()
  const matches: RegexMatch[] = []
  let stoppedBecause: RegexTestResult['stoppedBecause']
  for (const match of text.matchAll(regex)) {
    if (matches.length >= maxMatches) {
      stoppedBecause = 'max-matches'
      break
    }
    if (Date.now() - started > timeBudgetMs) {
      stoppedBecause = 'time'
      break
    }
    const indices = (match as RegExpMatchArray & { indices: ([number, number] | undefined)[] }).indices
    const groups = names.map((name, offset): RegexGroup => {
      const span = indices[offset + 1]
      return { number: offset + 1, name, text: match[offset + 1], start: span?.[0], end: span?.[1] }
    })
    matches.push({
      text: match[0],
      index: match.index,
      end: match.index + match[0].length,
      ...locate(text, match.index),
      groups,
    })
  }
  return { matches, stoppedBecause, risk: findBacktrackingRisk(pattern) }
}

/** Replaces matches. The replacement may use `$1`, `$<name>` and `$&` as in JavaScript. */
export function replaceRegex(pattern: string, flags: string, text: string, replacement: string): string {
  return text.replace(compileRegex(pattern, flags), replacement)
}
