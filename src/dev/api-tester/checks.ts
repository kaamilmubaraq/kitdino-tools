/** What a browser will block or change before a request leaves, so the page can say so before sending. */
import type { PreparedRequest } from './types'

/** Where the request runs: the browser's fetch, or the desktop app's native HTTP client. */
export type Runtime = 'browser' | 'app'

export type SendWarning =
  /** An http:// URL from an https:// page: the browser refuses it. */
  | { code: 'mixed-content'; blocking: true }
  /** This computer or the local network: the browser may block it, and the server must allow web pages. */
  | { code: 'local-network'; blocking: false }
  /** Headers the browser never lets a page set; they are dropped. */
  | { code: 'forbidden-headers'; blocking: false; names: string[] }
  /** GET and HEAD with a body: fetch throws. */
  | { code: 'body-not-allowed'; blocking: true }

/** Forbidden request headers from the Fetch standard, plus User-Agent, which Chromium still drops. */
const FORBIDDEN = new Set([
  'accept-charset',
  'accept-encoding',
  'access-control-request-headers',
  'access-control-request-method',
  'connection',
  'content-length',
  'cookie',
  'cookie2',
  'date',
  'dnt',
  'expect',
  'host',
  'keep-alive',
  'origin',
  'referer',
  'set-cookie',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'user-agent',
  'via',
])

export const isForbiddenHeader = (name: string): boolean => {
  const lower = name.toLowerCase()
  return FORBIDDEN.has(lower) || lower.startsWith('proxy-') || lower.startsWith('sec-')
}

/** This computer: localhost, 127.x.x.x and ::1. */
export const isLoopback = (hostname: string): boolean => {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '')
  return (
    host === 'localhost' || host.endsWith('.localhost') || host === '::1' || /^127\.\d+\.\d+\.\d+$/.test(host)
  )
}

/** Loopback, private (RFC 1918), link-local and `.local` hosts. */
export function isLocalHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) return true
  if (host === '::1' || host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80:'))
    return host.includes(':')
  const parts = host.split('.').map(Number)
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255))
    return false
  const [a, b] = parts as [number, number, number, number]
  return (
    a === 127 ||
    a === 10 ||
    a === 0 ||
    (a === 192 && b === 168) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 169 && b === 254)
  )
}

/**
 * The warnings for sending `request` from a page at `pageUrl`. The desktop app sends natively, so it has none.
 */
export function sendWarnings(request: PreparedRequest, runtime: Runtime, pageUrl: string): SendWarning[] {
  if (runtime === 'app') return []
  const warnings: SendWarning[] = []
  const target = new URL(request.url)
  const local = isLocalHost(target.hostname)
  // Browsers treat loopback as secure, so http://localhost is not mixed content; a LAN address over http is.
  if (new URL(pageUrl).protocol === 'https:' && target.protocol === 'http:' && !isLoopback(target.hostname))
    warnings.push({ code: 'mixed-content', blocking: true })
  if (local) warnings.push({ code: 'local-network', blocking: false })
  const names = [...new Set(request.headers.map(([name]) => name).filter(isForbiddenHeader))]
  if (names.length > 0) warnings.push({ code: 'forbidden-headers', blocking: false, names })
  if ((request.method === 'GET' || request.method === 'HEAD') && request.body.kind !== 'none')
    warnings.push({ code: 'body-not-allowed', blocking: true })
  return warnings
}
