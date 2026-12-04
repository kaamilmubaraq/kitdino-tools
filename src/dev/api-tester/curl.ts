/**
 * Reads a cURL command (as copied from browser dev tools or API docs) into a request.
 * `shell-quote` (MIT) splits the shell words; this file maps curl's options onto the request.
 */
import { ToolError } from '../../shared/errors'
import { findJsonError } from '../json/parse'
import { paramsFromUrl, splitUrl } from './query'
import { type ApiRequest, emptyRequest, type FormField, type KeyValue, type RawLanguage } from './types'

export interface CurlImport {
  request: ApiRequest
  /** Options that were understood but have no equivalent here (`--proxy`, `--cert`), to show as a note. */
  ignored: string[]
}

/** Options that take a value, mapped to what this importer does with it. */
const VALUE_OPTIONS: Record<string, string> = {
  '-X': 'method',
  '--request': 'method',
  '-H': 'header',
  '--header': 'header',
  '-d': 'data',
  '--data': 'data',
  '--data-ascii': 'data',
  '--data-binary': 'data',
  '--data-raw': 'data',
  '--data-urlencode': 'data-urlencode',
  '--json': 'json',
  '-F': 'form',
  '--form': 'form',
  '--form-string': 'form-string',
  '-u': 'user',
  '--user': 'user',
  '-A': 'user-agent',
  '--user-agent': 'user-agent',
  '-b': 'cookie',
  '--cookie': 'cookie',
  '-e': 'referer',
  '--referer': 'referer',
  '--url': 'url',
  '--oauth2-bearer': 'bearer',
  '-T': 'upload',
  '--upload-file': 'upload',
  // Understood, but nothing to set here.
  '-o': 'skip',
  '--output': 'skip',
  '-m': 'skip',
  '--max-time': 'skip',
  '--connect-timeout': 'skip',
  '--retry': 'skip',
  '-w': 'skip',
  '--write-out': 'skip',
  '-x': 'skip',
  '--proxy': 'skip',
  '--cacert': 'skip',
  '-E': 'skip',
  '--cert': 'skip',
  '--key': 'skip',
  '-c': 'skip',
  '--cookie-jar': 'skip',
  '-r': 'skip',
  '--range': 'skip',
  '--resolve': 'skip',
  '--max-redirs': 'skip',
}

/** Short flags without a value, so `-sSL` can be split into `-s -S -L`. */
const SHORT_FLAGS = new Set('sSLkivIGfgNqZ0123456#:'.split(''))

/** Decodes bash's `$'…'` strings (used by Chrome's "Copy as cURL") into plain single-quoted words. */
function expandAnsiCQuotes(command: string): string {
  return command.replace(/\$'((?:[^'\\]|\\.)*)'/g, (_whole, inner: string) => {
    const text = inner.replace(/\\(x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|[nrt'"\\])/g, (_m, sequence: string) => {
      if (sequence.startsWith('x') || sequence.startsWith('u'))
        return String.fromCharCode(Number.parseInt(sequence.slice(1), 16))
      return ({ n: '\n', r: '\r', t: '\t' } as Record<string, string>)[sequence] ?? sequence
    })
    return `'${text.replaceAll("'", `'\\''`)}'`
  })
}

/** Joins the lines of a command split with `\` (bash), `^` (Windows cmd) or a backtick (PowerShell). */
const joinLines = (command: string): string =>
  command
    .replace(/[\\^`][ \t]*\r?\n/g, ' ')
    .replace(/^\s*\$\s+/, '')
    .trim()

async function words(command: string): Promise<string[]> {
  const { parse } = await import('shell-quote')
  const entries = parse(expandAnsiCQuotes(joinLines(command)), (name) => `$${name}`)
  const out: string[] = []
  for (const entry of entries) {
    if (typeof entry === 'string') out.push(entry)
    else if ('pattern' in entry) out.push(entry.pattern)
    else if ('comment' in entry) break
    else break // `|`, `;`, `&&`: the curl command ends here
  }
  return out
}

const headerRow = (line: string): KeyValue | undefined => {
  const colon = line.indexOf(':')
  if (colon === -1) {
    // `-H "X-Empty;"` sends an empty header.
    return line.endsWith(';') ? { key: line.slice(0, -1).trim(), value: '', enabled: true } : undefined
  }
  return { key: line.slice(0, colon).trim(), value: line.slice(colon + 1).trim(), enabled: true }
}

const formField = (spec: string, literal: boolean): FormField => {
  const equals = spec.indexOf('=')
  const key = equals === -1 ? spec : spec.slice(0, equals)
  const raw = equals === -1 ? '' : spec.slice(equals + 1)
  if (!literal && raw.startsWith('@')) {
    const fileName = raw.slice(1).split(';')[0]!.split(/[\\/]/).pop() ?? 'file'
    return { key, value: '', enabled: true, kind: 'file', fileName }
  }
  return { key, value: literal ? raw : raw.replace(/^</, ''), enabled: true, kind: 'text' }
}

const decodeForm = (text: string) => {
  try {
    return decodeURIComponent(text.replaceAll('+', ' '))
  } catch {
    return text
  }
}

const languageOf = (contentType: string): RawLanguage | undefined => {
  const mime = contentType.toLowerCase()
  if (mime.includes('json')) return 'json'
  if (mime.includes('html')) return 'html'
  if (mime.includes('xml')) return 'xml'
  if (mime.startsWith('text/')) return 'text'
  return undefined
}

/**
 * Reads a cURL command. Throws a ToolError when the text is not a curl command or has no URL.
 * Files named with `@file` cannot be read from a web page, so they arrive as empty file fields to pick again.
 */
export async function parseCurl(command: string): Promise<CurlImport> {
  const tokens = await words(command)
  if (!/^curl(\.exe)?$/i.test(tokens[0] ?? ''))
    throw new ToolError('This does not look like a cURL command. It should start with "curl".', 'not-curl')

  const request = emptyRequest()
  const ignored: string[] = []
  const data: string[] = []
  const form: FormField[] = []
  let method: string | undefined
  let url: string | undefined
  let get = false
  let head = false
  let json = false
  let uploadName: string | undefined

  const take = (kind: string, value: string, option: string) => {
    switch (kind) {
      case 'method':
        method = value.toUpperCase()
        break
      case 'header': {
        const row = headerRow(value)
        if (row) request.headers.push(row)
        break
      }
      case 'data':
        data.push(value)
        break
      case 'data-urlencode': {
        const equals = value.indexOf('=')
        data.push(
          equals === -1
            ? encodeURIComponent(value)
            : `${value.slice(0, equals)}=${encodeURIComponent(value.slice(equals + 1))}`,
        )
        break
      }
      case 'json':
        json = true
        data.push(value)
        break
      case 'form':
      case 'form-string':
        form.push(formField(value, kind === 'form-string'))
        break
      case 'user': {
        const colon = value.indexOf(':')
        request.auth = {
          type: 'basic',
          username: colon === -1 ? value : value.slice(0, colon),
          password: colon === -1 ? '' : value.slice(colon + 1),
        }
        break
      }
      case 'user-agent':
        request.headers.push({ key: 'User-Agent', value, enabled: true })
        break
      case 'cookie':
        // A value without `=` names a cookie file, which a web page cannot read.
        if (value.includes('=')) request.headers.push({ key: 'Cookie', value, enabled: true })
        else ignored.push(option)
        break
      case 'referer':
        request.headers.push({ key: 'Referer', value, enabled: true })
        break
      case 'url':
        url ??= value
        break
      case 'bearer':
        request.auth = { type: 'bearer', token: value }
        break
      case 'upload':
        uploadName = value.split(/[\\/]/).pop() ?? 'file'
        break
      default:
        ignored.push(option)
    }
  }

  for (let index = 1; index < tokens.length; index++) {
    const token = tokens[index]!
    const kind = VALUE_OPTIONS[token]
    if (kind) {
      const value = tokens[++index]
      if (value === undefined) throw new ToolError(`${token} needs a value after it.`, 'curl-missing-value')
      take(kind, value, token)
      continue
    }
    if (token === '-G' || token === '--get') get = true
    else if (token === '-I' || token === '--head') head = true
    else if (/^-[A-Za-z]./.test(token) && !token.startsWith('--')) {
      // `-XPOST`, `-HAccept:…` (value attached) or `-sSL` (several flags).
      const attached = VALUE_OPTIONS[token.slice(0, 2)]
      if (attached) take(attached, token.slice(2), token.slice(0, 2))
      else
        for (const flag of token.slice(1)) {
          if (flag === 'G') get = true
          else if (flag === 'I') head = true
          else if (!SHORT_FLAGS.has(flag)) ignored.push(`-${flag}`)
        }
    } else if (token.startsWith('-') && token !== '-') {
      // Flags such as --compressed, --location, --insecure need nothing here.
    } else url ??= token
  }

  if (!url) throw new ToolError('The cURL command has no URL.', 'curl-no-url')

  const contentType = request.headers.find((row) => row.key.toLowerCase() === 'content-type')?.value ?? ''
  if (json) {
    if (!contentType) request.headers.push({ key: 'Content-Type', value: 'application/json', enabled: true })
    if (!request.headers.some((row) => row.key.toLowerCase() === 'accept'))
      request.headers.push({ key: 'Accept', value: 'application/json', enabled: true })
  }

  if (get && data.length > 0) {
    const { query } = splitUrl(url)
    url = `${splitUrl(url).base}?${[query, ...data].filter(Boolean).join('&')}${splitUrl(url).hash}`
  } else if (form.length > 0) {
    request.body = { type: 'form-data', fields: form }
  } else if (data.length > 0) {
    const text = data.join(json ? '' : '&')
    const language = json ? 'json' : languageOf(contentType)
    const isForm = /x-www-form-urlencoded/i.test(contentType)
    if (language) request.body = { type: 'raw', language, text }
    else if (!isForm && !findJsonError(text) && /^\s*[[{]/.test(text))
      request.body = { type: 'raw', language: 'json', text }
    else if (/^[^=&\s]+=[^&]*(&[^=&\s]+=[^&]*)*$/.test(text))
      request.body = {
        type: 'urlencoded',
        fields: text.split('&').map((pair) => {
          const equals = pair.indexOf('=')
          return {
            key: decodeForm(pair.slice(0, equals)),
            value: decodeForm(pair.slice(equals + 1)),
            enabled: true,
          }
        }),
      }
    else request.body = { type: 'raw', language: 'text', text }
    if (request.body.type !== 'raw' || language) {
      // The body type sets Content-Type when sending; keep a header only when it says something more.
      request.headers = request.headers.filter(
        (row) =>
          row.key.toLowerCase() !== 'content-type' ||
          !/^(application\/x-www-form-urlencoded|application\/json)$/i.test(row.value.trim()),
      )
    }
  } else if (uploadName) {
    request.body = { type: 'binary', fileName: uploadName }
  }

  request.method =
    method ??
    (head ? 'HEAD' : uploadName ? 'PUT' : data.length > 0 && !get ? 'POST' : form.length > 0 ? 'POST' : 'GET')
  request.url = url
  request.params = paramsFromUrl(url, [])
  return { request, ignored: [...new Set(ignored)] }
}
