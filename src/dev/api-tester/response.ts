/** Reading a response: what kind of body it is, how its status reads, and what to call it when saved. */

export type BodyKind = 'json' | 'xml' | 'html' | 'image' | 'text' | 'binary'

export type StatusTone = 'info' | 'success' | 'redirect' | 'client-error' | 'server-error'

/** Reason phrases, for HTTP/2 and HTTP/3 responses, which carry none (`statusText` is empty). */
const REASONS: Record<number, string> = {
  100: 'Continue',
  101: 'Switching Protocols',
  200: 'OK',
  201: 'Created',
  202: 'Accepted',
  203: 'Non-Authoritative Information',
  204: 'No Content',
  205: 'Reset Content',
  206: 'Partial Content',
  207: 'Multi-Status',
  301: 'Moved Permanently',
  302: 'Found',
  303: 'See Other',
  304: 'Not Modified',
  307: 'Temporary Redirect',
  308: 'Permanent Redirect',
  400: 'Bad Request',
  401: 'Unauthorized',
  402: 'Payment Required',
  403: 'Forbidden',
  404: 'Not Found',
  405: 'Method Not Allowed',
  406: 'Not Acceptable',
  408: 'Request Timeout',
  409: 'Conflict',
  410: 'Gone',
  411: 'Length Required',
  412: 'Precondition Failed',
  413: 'Content Too Large',
  414: 'URI Too Long',
  415: 'Unsupported Media Type',
  416: 'Range Not Satisfiable',
  418: "I'm a teapot",
  422: 'Unprocessable Content',
  425: 'Too Early',
  426: 'Upgrade Required',
  428: 'Precondition Required',
  429: 'Too Many Requests',
  431: 'Request Header Fields Too Large',
  451: 'Unavailable For Legal Reasons',
  500: 'Internal Server Error',
  501: 'Not Implemented',
  502: 'Bad Gateway',
  503: 'Service Unavailable',
  504: 'Gateway Timeout',
  505: 'HTTP Version Not Supported',
}

/** "404 Not Found": the server's own phrase when it sent one, else the standard one. */
export const statusLine = (status: number, statusText = ''): string =>
  `${status} ${statusText.trim() || REASONS[status] || ''}`.trim()

export function statusTone(status: number): StatusTone {
  if (status >= 500) return 'server-error'
  if (status >= 400) return 'client-error'
  if (status >= 300) return 'redirect'
  if (status >= 200) return 'success'
  return 'info'
}

const mimeOf = (contentType: string) => contentType.split(';')[0]!.trim().toLowerCase()

/** True when the first bytes look like text: no NUL bytes and valid UTF-8 (a cut-off last character is fine). */
export function looksLikeText(bytes: Uint8Array): boolean {
  const sample = bytes.subarray(0, 4096)
  if (sample.includes(0)) return false
  try {
    new TextDecoder('utf-8', { fatal: true }).decode(sample.subarray(0, trimPartialCharacter(sample)))
    return true
  } catch {
    return false
  }
}

/** The length of `bytes` without a UTF-8 character cut off at the end. */
function trimPartialCharacter(bytes: Uint8Array): number {
  for (let back = 1; back <= Math.min(3, bytes.length); back++) {
    const byte = bytes[bytes.length - back]!
    if ((byte & 0xc0) === 0x80) continue
    if (byte >= 0xc0) {
      const needed = byte >= 0xf0 ? 4 : byte >= 0xe0 ? 3 : 2
      return needed > back ? bytes.length - back : bytes.length
    }
    return bytes.length
  }
  return bytes.length
}

/** What the response body is, from its Content-Type and, when that is missing or vague, its first bytes. */
export function classifyBody(contentType: string, firstBytes: Uint8Array): BodyKind {
  const mime = mimeOf(contentType)
  if (mime.startsWith('image/')) return 'image'
  if (mime === 'application/json' || mime.endsWith('+json') || mime === 'text/json') return 'json'
  if (mime === 'text/html' || mime === 'application/xhtml+xml') return 'html'
  if (mime === 'application/xml' || mime === 'text/xml' || mime.endsWith('+xml')) return 'xml'
  const textual =
    mime.startsWith('text/') || /javascript|ecmascript|csv|yaml|x-www-form-urlencoded|graphql/.test(mime)
  if (!textual && !looksLikeText(firstBytes)) return 'binary'
  const start = new TextDecoder().decode(firstBytes.subarray(0, 256)).trimStart()
  if (!textual || mime === 'text/plain') {
    if (start.startsWith('{') || start.startsWith('[')) return 'json'
    if (/^<!doctype html|^<html/i.test(start)) return 'html'
    if (start.startsWith('<?xml')) return 'xml'
  }
  return 'text'
}

const EXTENSIONS: Record<string, string> = {
  'application/json': 'json',
  'application/xml': 'xml',
  'text/xml': 'xml',
  'text/html': 'html',
  'text/plain': 'txt',
  'text/csv': 'csv',
  'application/pdf': 'pdf',
  'application/zip': 'zip',
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
  'image/avif': 'avif',
}

/** A name for the saved response: the URL's last path segment, with an extension from the Content-Type. */
export function responseFileName(url: string, contentType: string): string {
  let segment = ''
  try {
    segment = decodeURIComponent(new URL(url).pathname.split('/').filter(Boolean).pop() ?? '')
  } catch {
    segment = ''
  }
  const safe = segment.replace(/[\\/:*?"<>|]+/g, '-').slice(0, 80)
  const mime = mimeOf(contentType)
  const extension =
    EXTENSIONS[mime] ?? (mime.endsWith('+json') ? 'json' : mime.endsWith('+xml') ? 'xml' : 'bin')
  if (safe.includes('.')) return safe
  return `${safe || 'response'}.${extension}`
}

/**
 * True when the browser may have hidden response headers (a cross-origin page only ever sees Cache-Control,
 * Content-Language, Content-Length, Content-Type, Expires, Last-Modified and Pragma unless the server exposes more): a cross-origin response that does not expose all of them
 * with `Access-Control-Expose-Headers: *`.
 */
export function headersMayBeHidden(
  headers: readonly [string, string][],
  requestUrl: string,
  pageUrl: string,
): boolean {
  if (new URL(requestUrl).origin === new URL(pageUrl).origin) return false
  const exposed = headers.find(([name]) => name.toLowerCase() === 'access-control-expose-headers')?.[1] ?? ''
  if (exposed.split(',').some((name) => name.trim() === '*')) return false
  return true
}
