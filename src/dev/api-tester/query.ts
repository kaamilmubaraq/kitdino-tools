/**
 * Query string ⇄ parameter table, without `new URL()`: the URL being typed is often incomplete and may hold
 * `{{variables}}`, which `URL` would reject or percent-encode.
 */
import type { KeyValue } from './types'

const VARIABLE = /(\{\{[^{}]*\}\})/

/** Decodes `%xx` escapes, keeping the text as it is when an escape is broken (`100%`). */
const safeDecode = (text: string): string => {
  try {
    return decodeURIComponent(text)
  } catch {
    return text
  }
}

/** Encodes what would break the query (`&`, `=`, `#`, `%`, spaces, `+`), leaving `{{variables}}` intact. */
export const encodeQueryPart = (text: string): string =>
  text
    .split(VARIABLE)
    .map((part, index) =>
      index % 2 === 1
        ? part
        : encodeURIComponent(part).replace(/%(2C|3A|2F|40|24|3B|21|27|28|29|2A)/gi, decodeURIComponent),
    )
    .join('')

/** Splits a URL into the part before `?`, the query (without `?`) and the fragment (with `#`). */
export function splitUrl(url: string): { base: string; query: string; hash: string } {
  const hashAt = url.indexOf('#')
  const hash = hashAt === -1 ? '' : url.slice(hashAt)
  const rest = hashAt === -1 ? url : url.slice(0, hashAt)
  const queryAt = rest.indexOf('?')
  return queryAt === -1
    ? { base: rest, query: '', hash }
    : { base: rest.slice(0, queryAt), query: rest.slice(queryAt + 1), hash }
}

/** The query parameters of a URL, decoded, in order. `a=1&b&a=2` gives three rows. */
export function parseQuery(url: string): KeyValue[] {
  const { query } = splitUrl(url)
  if (query === '') return []
  return query
    .split('&')
    .filter((pair) => pair !== '')
    .map((pair) => {
      const equals = pair.indexOf('=')
      const key = equals === -1 ? pair : pair.slice(0, equals)
      const value = equals === -1 ? '' : pair.slice(equals + 1)
      return { key: safeDecode(key), value: safeDecode(value), enabled: true }
    })
}

/** The URL with its query replaced by the enabled parameters. Rows with neither key nor value are skipped. */
export function withQuery(url: string, params: readonly KeyValue[]): string {
  const { base, hash } = splitUrl(url)
  const query = params
    .filter((param) => param.enabled && (param.key !== '' || param.value !== ''))
    .map((param) =>
      param.value === ''
        ? encodeQueryPart(param.key)
        : `${encodeQueryPart(param.key)}=${encodeQueryPart(param.value)}`,
    )
    .join('&')
  return `${base}${query ? `?${query}` : ''}${hash}`
}

/**
 * The parameter table after the URL was edited: the URL's parameters (enabled), then the disabled rows the person
 * had switched off, which the URL does not show.
 */
export const paramsFromUrl = (url: string, previous: readonly KeyValue[]): KeyValue[] => [
  ...parseQuery(url),
  ...previous.filter((param) => !param.enabled),
]
