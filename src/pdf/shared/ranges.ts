import { ToolError } from '../../shared/errors'

const RANGE_HELP = 'Write pages like 1-3, 5, 8-10, or odd and even.'

function invalid(message: string): never {
  throw new ToolError(`${message} ${RANGE_HELP}`, 'pdf-page-range')
}

/** Turns one token (`4`, `2-6`, `7-`, `all`, `odd`, `even`) into zero-based page indexes. */
function parseToken(token: string, pageCount: number): number[] {
  if (token === 'all') return Array.from({ length: pageCount }, (_, index) => index)
  // Page 1 is index 0, so the odd pages are the even indexes.
  if (token === 'odd' || token === 'even') {
    const first = token === 'odd' ? 0 : 1
    return Array.from({ length: Math.ceil((pageCount - first) / 2) }, (_, step) => first + step * 2)
  }
  const match = /^(\d+)(?:(-)(\d*))?$/.exec(token)
  if (!match) return invalid(`"${token}" is not a page or a page range.`)
  const first = Number(match[1])
  const last = match[2] ? (match[3] ? Number(match[3]) : pageCount) : first
  for (const page of [first, last]) {
    if (page < 1 || page > pageCount) {
      return invalid(
        `Page ${page} does not exist. This PDF has ${pageCount} ${pageCount === 1 ? 'page' : 'pages'}.`,
      )
    }
  }
  const step = first <= last ? 1 : -1
  return Array.from({ length: Math.abs(last - first) + 1 }, (_, index) => first - 1 + index * step)
}

/**
 * Parses a page selection into groups of zero-based indexes, one group per comma.
 * `"1-3, 5, 8-"` on a 10-page file gives `[[0,1,2],[4],[7,8,9]]`.
 * Ranges may run backwards (`5-3`), `all` means every page, and `odd` or `even` pick every other page.
 */
export function parsePageGroups(text: string, pageCount: number): number[][] {
  const tokens = text
    .toLowerCase()
    .replace(/\s*-\s*/g, '-')
    .split(/[,;\s]+/)
    .filter(Boolean)
  if (tokens.length === 0) return invalid('Enter the pages you want.')
  // `even` on a one-page file picks nothing: skip such groups, and complain if nothing is left.
  const groups = tokens.map((token) => parseToken(token, pageCount)).filter((group) => group.length > 0)
  return groups.length > 0 ? groups : invalid('This PDF has no pages like that.')
}

/** Like {@link parsePageGroups} but flattened into one list, in the order written. */
export const parsePageRanges = (text: string, pageCount: number): number[] =>
  parsePageGroups(text, pageCount).flat()

/** Every page index of a document, in order. */
export const allPages = (pageCount: number): number[] =>
  Array.from({ length: pageCount }, (_, index) => index)
