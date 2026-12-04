import { ToolError } from '../../shared/errors'

/**
 * A strict JSON parser that keeps the original text of numbers and strings.
 * It gives the same plain-English error in every browser (the built-in messages differ),
 * and lets us reformat JSON without rounding big numbers such as 12345678901234567890.
 */

export type JsonNode =
  | { kind: 'object'; members: { key: string; value: JsonNode }[] }
  | { kind: 'array'; items: JsonNode[] }
  | { kind: 'scalar'; raw: string }

export interface JsonSyntaxIssue {
  message: string
  /** 1-based. */
  line: number
  /** 1-based. */
  column: number
  /** 0-based character offset. */
  offset: number
}

const MAX_DEPTH = 500
const WHITESPACE = new Set([' ', '\t', '\n', '\r'])

class Failure {
  constructor(
    readonly offset: number,
    readonly message: string,
  ) {}
}

/** Turns a character offset into a 1-based line and column. */
export function locate(text: string, offset: number): { line: number; column: number } {
  const before = text.slice(0, offset)
  const line = before.split('\n').length
  return { line, column: offset - (before.lastIndexOf('\n') + 1) + 1 }
}

function describe(character: string | undefined): string {
  if (character === undefined) return 'the end of the text'
  if (character === '\n') return 'a line break'
  return `"${character}"`
}

function parseTree(text: string): JsonNode {
  let position = 0

  const skipSpace = () => {
    while (position < text.length && WHITESPACE.has(text[position]!)) position++
  }

  const fail = (message: string, at = position): never => {
    throw new Failure(at, message)
  }

  const expectedHint = (expected: string): never => {
    const found = text[position]
    if (found === undefined) return fail(`The text ends too early. Expected ${expected}.`)
    if (found === "'") return fail('Strings and names must use double quotes ("), not single quotes (\').')
    if (found === '/') return fail('JSON does not allow comments.')
    return fail(`Unexpected ${describe(found)}. Expected ${expected}.`)
  }

  const parseString = (): string => {
    const start = position
    position++ // opening quote
    while (position < text.length) {
      const character = text[position]!
      if (character === '"') return text.slice(start, ++position)
      if (character === '\n' || character < ' ') {
        return fail('A string cannot contain a raw line break or control character. Use \\n instead.')
      }
      if (character === '\\') {
        const escapeChar = text[position + 1]
        if (escapeChar !== undefined && '"\\/bfnrt'.includes(escapeChar)) position += 2
        else if (escapeChar === 'u' && /^[0-9a-fA-F]{4}$/.test(text.slice(position + 2, position + 6)))
          position += 6
        else
          return fail(
            'Invalid escape in a string. Valid escapes are \\" \\\\ \\/ \\b \\f \\n \\r \\t and \\uXXXX.',
          )
      } else position++
    }
    return fail('This string is never closed. Add the closing double quote (").', start)
  }

  const parseNumber = (): string => {
    const match = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(text.slice(position, position + 400))
    if (!match) return expectedHint('a value')
    position += match[0].length
    if (/[\d.]/.test(text[position] ?? '')) fail('Numbers cannot have leading zeros or extra dots.')
    return match[0]
  }

  const parseValue = (depth: number): JsonNode => {
    if (depth > MAX_DEPTH) return fail('This JSON is nested too deeply to read.')
    skipSpace()
    const character = text[position]
    if (character === '{') return parseObject(depth)
    if (character === '[') return parseArray(depth)
    if (character === '"') return { kind: 'scalar', raw: parseString() }
    for (const word of ['true', 'false', 'null']) {
      if (text.startsWith(word, position)) {
        position += word.length
        return { kind: 'scalar', raw: word }
      }
    }
    if (character === '-' || (character !== undefined && character >= '0' && character <= '9')) {
      return { kind: 'scalar', raw: parseNumber() }
    }
    if (/^(?:undefined|NaN|Infinity)/.test(text.slice(position, position + 9))) {
      return fail('JSON has no undefined, NaN or Infinity. Use null or a number.')
    }
    return expectedHint('a value (a string, number, true, false, null, [ or {)')
  }

  const parseObject = (depth: number): JsonNode => {
    const members: { key: string; value: JsonNode }[] = []
    position++ // {
    skipSpace()
    if (text[position] === '}') {
      position++
      return { kind: 'object', members }
    }
    for (;;) {
      skipSpace()
      if (text[position] !== '"') {
        if (text[position] === '}' && members.length > 0)
          return fail('A comma is not allowed after the last item. Remove it.', position - 1)
        expectedHint('a name in double quotes')
      }
      const key = parseString()
      skipSpace()
      if (text[position] !== ':') expectedHint('a colon (:) after the name')
      position++
      members.push({ key, value: parseValue(depth + 1) })
      skipSpace()
      if (text[position] === ',') {
        position++
        continue
      }
      if (text[position] === '}') {
        position++
        return { kind: 'object', members }
      }
      expectedHint('a comma (,) or a closing brace (})')
    }
  }

  const parseArray = (depth: number): JsonNode => {
    const items: JsonNode[] = []
    position++ // [
    skipSpace()
    if (text[position] === ']') {
      position++
      return { kind: 'array', items }
    }
    for (;;) {
      skipSpace()
      if (text[position] === ']')
        return fail('A comma is not allowed after the last item. Remove it.', position - 1)
      items.push(parseValue(depth + 1))
      skipSpace()
      if (text[position] === ',') {
        position++
        continue
      }
      if (text[position] === ']') {
        position++
        return { kind: 'array', items }
      }
      expectedHint('a comma (,) or a closing bracket (])')
    }
  }

  skipSpace()
  if (position >= text.length) fail('There is no JSON here yet. Paste or type some.')
  const root = parseValue(0)
  skipSpace()
  if (position < text.length) fail(`Unexpected ${describe(text[position])} after the end of the JSON.`)
  return root
}

/** Parses JSON text into a lossless tree, or throws a `ToolError` that names the line and column. */
export function parseJsonTree(text: string): JsonNode {
  const source = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
  try {
    return parseTree(source)
  } catch (failure) {
    if (!(failure instanceof Failure)) throw failure
    const { line, column } = locate(source, failure.offset)
    throw new ToolError(`Line ${line}, column ${column}: ${failure.message}`, 'json-syntax', {
      cause: { message: failure.message, line, column, offset: failure.offset } satisfies JsonSyntaxIssue,
    })
  }
}

/** The syntax problem in this JSON text, or `undefined` when it is valid. */
export function findJsonError(text: string): JsonSyntaxIssue | undefined {
  try {
    parseJsonTree(text)
    return undefined
  } catch (error) {
    if (error instanceof ToolError && error.code === 'json-syntax') return error.cause as JsonSyntaxIssue
    throw error
  }
}
