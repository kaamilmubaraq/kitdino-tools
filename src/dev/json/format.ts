import { type JsonNode, parseJsonTree } from './parse'

export interface FormatJsonOptions {
  /** Spaces per level (0 to 8) or `'tab'`. Default 2. */
  indent?: number | 'tab'
  /** Sort object keys alphabetically at every level. Default false. */
  sortKeys?: boolean
}

const keyText = (rawKey: string): string => JSON.parse(rawKey) as string

function print(node: JsonNode, unit: string, level: number, sortKeys: boolean): string {
  if (node.kind === 'scalar') return node.raw
  const pretty = unit !== ''
  const inner = pretty ? `\n${unit.repeat(level + 1)}` : ''
  const closing = pretty ? `\n${unit.repeat(level)}` : ''
  const separator = pretty ? `,${inner}` : ','
  if (node.kind === 'array') {
    if (node.items.length === 0) return '[]'
    return (
      '[' +
      inner +
      node.items.map((item) => print(item, unit, level + 1, sortKeys)).join(separator) +
      closing +
      ']'
    )
  }
  if (node.members.length === 0) return '{}'
  const members = sortKeys
    ? [...node.members].sort((a, b) => {
        const left = keyText(a.key)
        const right = keyText(b.key)
        return left < right ? -1 : left > right ? 1 : 0
      })
    : node.members
  const colon = pretty ? ': ' : ':'
  return (
    '{' +
    inner +
    members
      .map((member) => member.key + colon + print(member.value, unit, level + 1, sortKeys))
      .join(separator) +
    closing +
    '}'
  )
}

/** Pretty-prints JSON. Numbers and strings are kept exactly as written. Throws a `ToolError` with the line and column of a mistake. */
export function formatJson(text: string, options: FormatJsonOptions = {}): string {
  const { indent = 2, sortKeys = false } = options
  const unit = indent === 'tab' ? '\t' : ' '.repeat(Math.min(Math.max(Math.trunc(indent), 0), 8))
  return print(parseJsonTree(text), unit, 0, sortKeys)
}

/** Removes all optional whitespace. */
export function minifyJson(text: string, options: { sortKeys?: boolean } = {}): string {
  return print(parseJsonTree(text), '', 0, options.sortKeys ?? false)
}

/** Parses JSON text into plain JavaScript values, after checking it with the friendly parser. */
export function parseJson(text: string): unknown {
  parseJsonTree(text)
  return JSON.parse(text.charCodeAt(0) === 0xfeff ? text.slice(1) : text)
}
