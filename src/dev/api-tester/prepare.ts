/** Turns the edited request into one that can be sent: variables, auth, content type, and checks before sending. */
import { ToolError } from '../../shared/errors'
import { findJsonError } from '../json/parse'
import { encodeQueryPart, splitUrl } from './query'
import type {
  ApiRequest,
  KeyValue,
  PreparedBody,
  PreparedFormField,
  PreparedRequest,
  RawLanguage,
} from './types'
import { substitute, variableMap } from './variables'

export interface PrepareOptions {
  /** The active environment's variables. */
  variables?: readonly KeyValue[]
  /** Keep unknown `{{names}}` instead of failing (for code snippets of a half-finished request). */
  allowMissingVariables?: boolean
  /** Fail when a raw JSON body is not valid JSON. On by default; "Send anyway" turns it off. */
  checkJson?: boolean
  now?: Date
}

const RAW_TYPES: Record<RawLanguage, string> = {
  json: 'application/json',
  xml: 'application/xml',
  html: 'text/html',
  text: 'text/plain',
}

/** RFC 9110 token characters: what a header name may contain. */
const HEADER_NAME = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/

/** Hosts on this computer or the local network: a URL without a scheme gets `http://` for these. */
const LOCAL_START =
  /^(localhost|127\.|0\.0\.0\.0|\[::1\]|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|[^/:?#]+\.local\b)/i

/** Adds `https://` (or `http://` for a local address) when the URL has no scheme, as browsers' address bars do. */
export const withScheme = (url: string): string =>
  /^[a-z][a-z\d+.-]*:\/\//i.test(url) ? url : `${LOCAL_START.test(url) ? 'http' : 'https'}://${url}`

const utf8Base64 = (text: string): string => {
  let binary = ''
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte)
  return btoa(binary)
}

const hasHeader = (headers: readonly [string, string][], name: string) =>
  headers.some(([key]) => key.toLowerCase() === name.toLowerCase())

const withoutHeader = (headers: [string, string][], name: string) =>
  headers.filter(([key]) => key.toLowerCase() !== name.toLowerCase())

/** Checks the final URL and returns it in its normal form. */
function checkUrl(url: string): string {
  if (url.trim() === '') throw new ToolError('Type a URL to send the request to.', 'empty-url')
  let parsed: URL
  try {
    parsed = new URL(withScheme(url.trim()))
  } catch {
    throw new ToolError(
      `"${url}" is not a valid URL. Check for spaces or a missing domain, like https://api.example.com/users.`,
      'invalid-url',
    )
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:')
    throw new ToolError('Only http:// and https:// addresses can be sent.', 'unsupported-scheme')
  return parsed.href
}

function checkHeader(name: string, value: string) {
  if (!HEADER_NAME.test(name))
    throw new ToolError(
      `"${name}" is not a valid header name. Use letters, digits and dashes, with no spaces.`,
      'invalid-header',
    )
  if (/[\r\n]/.test(value))
    throw new ToolError(
      `The value of the ${name} header has a line break. Keep it on one line.`,
      'invalid-header',
    )
}

/**
 * Fills in variables, applies auth and the body's content type, and checks the URL, headers and JSON body.
 * Throws a ToolError that says what to fix.
 */
export function prepareRequest(request: ApiRequest, options: PrepareOptions = {}): PreparedRequest {
  const values = variableMap(options.variables ?? [])
  const missing = new Set<string>()
  const fill = (text: string) => {
    const result = substitute(text, values, options.now)
    for (const name of result.missing) missing.add(name)
    return result.text
  }
  const enabled = <T extends KeyValue>(rows: readonly T[]) =>
    rows.filter((row) => row.enabled && row.key.trim() !== '')

  let url = fill(request.url.trim())
  let headers: [string, string][] = enabled(request.headers).map((row) => [
    fill(row.key.trim()),
    fill(row.value),
  ])

  const { auth } = request
  if (auth.type === 'bearer' && auth.token.trim() !== '') {
    headers = [
      ...withoutHeader(headers, 'authorization'),
      ['Authorization', `Bearer ${fill(auth.token.trim())}`],
    ]
  } else if (auth.type === 'basic' && (auth.username !== '' || auth.password !== '')) {
    const pair = `${fill(auth.username)}:${fill(auth.password)}`
    headers = [...withoutHeader(headers, 'authorization'), ['Authorization', `Basic ${utf8Base64(pair)}`]]
  } else if (auth.type === 'api-key' && auth.key.trim() !== '') {
    const key = fill(auth.key.trim())
    const value = fill(auth.value)
    if (auth.placement === 'header') headers = [...withoutHeader(headers, key), [key, value]]
    else {
      const { base, query, hash } = splitUrl(url)
      const pair = `${encodeQueryPart(key)}=${encodeQueryPart(value)}`
      url = `${base}?${query ? `${query}&` : ''}${pair}${hash}`
    }
  }

  const body = prepareBody(request, fill)
  const contentType = defaultContentType(request)
  if (request.body.type === 'form-data') {
    // The browser writes the multipart boundary into this header; a hand-written one would lack it.
    headers = headers.filter(
      ([key, value]) => key.toLowerCase() !== 'content-type' || !/multipart\//i.test(value),
    )
  } else if (contentType && !hasHeader(headers, 'content-type')) headers.push(['Content-Type', contentType])

  if (missing.size > 0 && !options.allowMissingVariables) {
    const names = [...missing].map((name) => `{{${name}}}`).join(', ')
    throw new ToolError(
      `${names} ${missing.size === 1 ? 'has' : 'have'} no value. Add ${missing.size === 1 ? 'it' : 'them'} to the environment, or remove ${missing.size === 1 ? 'it' : 'them'}.`,
      'missing-variable',
    )
  }
  for (const [name, value] of headers) checkHeader(name, value)
  if (
    (options.checkJson ?? true) &&
    request.body.type === 'raw' &&
    request.body.language === 'json' &&
    body.kind === 'text'
  ) {
    const issue = body.text.trim() === '' ? undefined : findJsonError(body.text)
    if (issue)
      throw new ToolError(
        `The JSON body has a mistake on line ${issue.line}, column ${issue.column}: ${issue.message}`,
        'invalid-json',
      )
  }

  return { method: request.method.trim().toUpperCase() || 'GET', url: checkUrl(url), headers, body }
}

function defaultContentType(request: ApiRequest): string | undefined {
  const { body } = request
  if (body.type === 'raw') return RAW_TYPES[body.language]
  if (body.type === 'urlencoded') return 'application/x-www-form-urlencoded'
  if (body.type === 'binary' && body.file) return body.file.type || 'application/octet-stream'
  return undefined
}

function prepareBody(request: ApiRequest, fill: (text: string) => string): PreparedBody {
  const { body } = request
  switch (body.type) {
    case 'none':
      return { kind: 'none' }
    case 'raw':
      return { kind: 'text', text: fill(body.text) }
    case 'urlencoded': {
      const pairs = body.fields
        .filter((field) => field.enabled && field.key.trim() !== '')
        .map((field) => `${formEncode(fill(field.key))}=${formEncode(fill(field.value))}`)
      return { kind: 'text', text: pairs.join('&') }
    }
    case 'form-data':
      return {
        kind: 'form',
        fields: body.fields
          .filter((field) => field.enabled && field.key.trim() !== '')
          .map(
            (field): PreparedFormField =>
              field.kind === 'file'
                ? {
                    name: fill(field.key),
                    file: field.file,
                    fileName: field.fileName ?? 'file',
                    ...(field.file?.type ? { contentType: field.file.type } : {}),
                  }
                : { name: fill(field.key), value: fill(field.value) },
          ),
      }
    case 'binary':
      return body.file
        ? { kind: 'blob', blob: body.file, ...(body.fileName ? { fileName: body.fileName } : {}) }
        : { kind: 'none' }
  }
}

/** application/x-www-form-urlencoded: like URLSearchParams, spaces become `+`. */
const formEncode = (text: string): string => new URLSearchParams([['', text]]).toString().slice(1)
