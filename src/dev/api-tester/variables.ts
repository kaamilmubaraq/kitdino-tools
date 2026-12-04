/** `{{variables}}` in URLs, headers, bodies and auth fields, filled from the active environment. */
import type { KeyValue } from './types'

const PATTERN = /\{\{\s*([^{}\s]+)\s*\}\}/g

/** Built-in values that change on every send, named as in other API clients so imported requests keep working. */
const DYNAMIC: Record<string, (now: Date) => string> = {
  $timestamp: (now) => String(Math.floor(now.getTime() / 1000)),
  $isoTimestamp: (now) => now.toISOString(),
  $guid: () => crypto.randomUUID(),
  $randomUUID: () => crypto.randomUUID(),
  $randomInt: () => String(Math.floor(Math.random() * 1001)),
}

/** The enabled variables as a lookup. A later row with the same name wins, as in a list read top to bottom. */
export const variableMap = (variables: readonly KeyValue[]): Map<string, string> =>
  new Map(
    variables.filter((row) => row.enabled && row.key.trim() !== '').map((row) => [row.key.trim(), row.value]),
  )

/** The variable names a text uses, in order, without repeats. */
export const findVariables = (text: string): string[] => [
  ...new Set([...text.matchAll(PATTERN)].map((match) => match[1]!)),
]

export interface Substitution {
  text: string
  /** Names used in the text that have no value. They stay in the text as `{{name}}`. */
  missing: string[]
}

/** Fills in `{{name}}` from `values`, then the dynamic `{{$…}}` values. Values are not filled in again. */
export function substitute(
  text: string,
  values: ReadonlyMap<string, string>,
  now = new Date(),
): Substitution {
  const missing = new Set<string>()
  const filled = text.replace(PATTERN, (whole, name: string) => {
    const value = values.get(name) ?? DYNAMIC[name]?.(now)
    if (value === undefined) {
      missing.add(name)
      return whole
    }
    return value
  })
  return { text: filled, missing: [...missing] }
}
