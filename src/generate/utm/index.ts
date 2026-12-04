import { ToolError } from '../../shared/errors'

export interface UtmParams {
  source: string
  medium?: string
  campaign?: string
  term?: string
  content?: string
  id?: string
}

export interface UtmOptions {
  /** Write the values in lower case, which keeps reports tidy. Default true. */
  lowercase?: boolean
}

const UTM_KEYS: [keyof UtmParams, string][] = [
  ['source', 'utm_source'],
  ['medium', 'utm_medium'],
  ['campaign', 'utm_campaign'],
  ['term', 'utm_term'],
  ['content', 'utm_content'],
  ['id', 'utm_id'],
]

/** Click-tracking parameters that do nothing for the visitor. */
const TRACKING =
  /^(utm_[a-z_]+|fbclid|gclid|dclid|msclkid|yclid|mc_eid|mc_cid|igshid|twclid|ttclid|_hsenc|_hsmi|mkt_tok|vero_id)$/i

function readUrl(text: string): URL {
  const value = text.trim()
  if (value === '') throw new ToolError('Enter the web address first.', 'utm-url-empty')
  const invalid = (cause?: unknown) =>
    new ToolError('This does not look like a web address. Try https://example.com/page.', 'utm-url-invalid', {
      cause,
    })
  if (/\s/.test(value)) throw invalid()
  try {
    const link = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`)
    // A real address has a dot ("example.com"), is "localhost" or is an IPv6 literal.
    if (!/[.:]/.test(link.hostname) && link.hostname !== 'localhost') throw invalid()
    return link
  } catch (cause) {
    throw cause instanceof ToolError ? cause : invalid(cause)
  }
}

/** Adds UTM tracking parameters to a link, keeping the parameters it already has. */
export function buildUtmUrl(url: string, params: UtmParams, options: UtmOptions = {}): string {
  const { lowercase = true } = options
  if (params.source.trim() === '')
    throw new ToolError('The source is required, for example "newsletter" or "twitter".', 'utm-source')
  const link = readUrl(url)
  for (const [key, name] of UTM_KEYS) {
    const raw = params[key]?.trim()
    if (raw) link.searchParams.set(name, lowercase ? raw.toLowerCase() : raw)
  }
  return link.href
}

export interface CleanedUrl {
  url: string
  /** Names of the parameters that were removed. */
  removed: string[]
}

/** Removes tracking parameters (utm_*, fbclid, gclid and similar) from a link. */
export function stripTracking(url: string): CleanedUrl {
  const link = readUrl(url)
  const removed = [...new Set([...link.searchParams.keys()].filter((name) => TRACKING.test(name)))]
  for (const name of removed) link.searchParams.delete(name)
  return { url: link.href, removed }
}

/** Reads the UTM values already in a link. */
export function parseUtm(url: string): Partial<UtmParams> {
  const link = readUrl(url)
  return Object.fromEntries(
    UTM_KEYS.flatMap(([key, name]) =>
      link.searchParams.has(name) ? [[key, link.searchParams.get(name)!]] : [],
    ),
  )
}
