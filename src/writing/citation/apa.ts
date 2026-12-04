/** APA 7th edition. Titles are printed as entered: type them in sentence case, as APA asks. */

import {
  familyName,
  initialedName,
  inTextNames,
  isOrganization,
  isPageRange,
  italic,
  joinParts,
  linkOf,
  monthName,
  pageRange,
  shortTitle,
  terminate,
} from './text'
import type { CitationOptions, CitationSource, Contributor, PartialDate } from './types'

/** "Smith, J., & Doe, A." Twenty or more authors: the first 19, an ellipsis, then the last. */
const authorList = (authors: readonly Contributor[]): string => {
  const names = authors.map(initialedName)
  if (names.length === 1) return names[0]!
  if (names.length <= 20) return `${names.slice(0, -1).join(', ')}, & ${names[names.length - 1]}`
  return `${names.slice(0, 19).join(', ')}, . . . ${names[names.length - 1]}`
}

/** "2020", "2020, March 5" or "n.d." */
const dateText = (date: PartialDate | undefined, withDay: boolean): string => {
  if (!date?.year) return 'n.d.'
  const month = withDay ? monthName(date) : undefined
  return month ? `${date.year}, ${month}${date.day ? ` ${date.day}` : ''}` : String(date.year)
}

const inTextFor = (source: CitationSource, page?: string): string => {
  const year = source.published?.year ?? 'n.d.'
  const who =
    source.authors.length > 0
      ? inTextNames(source.authors, '&', 3)
      : source.type === 'journal'
        ? `“${shortTitle(source.title)}”`
        : italic(shortTitle(source.title))
  const pageText = page ? `, ${isPageRange(page) ? 'pp.' : 'p.'} ${pageRange(page)}` : ''
  return `(${who}, ${year}${pageText})`
}

export const formatApa = (source: CitationSource, options: CitationOptions = {}) => {
  const author = source.authors.length > 0 ? terminate(authorList(source.authors)) : undefined
  const link = linkOf(source)
  const date = `(${dateText(source.published, source.type === 'website' || source.type === 'video')}).`
  let title: string
  let rest: string[]
  switch (source.type) {
    case 'book':
      title = terminate(italic(source.title) + (source.edition ? ` (${source.edition} ed.)` : ''))
      rest = [terminate(source.publisher)]
      break
    case 'website': {
      const siteIsAuthor = source.authors.some((a) => isOrganization(a) && familyName(a) === source.siteName)
      title = terminate(italic(source.title))
      rest = source.siteName && !siteIsAuthor ? [terminate(source.siteName)] : []
      break
    }
    case 'journal': {
      const volume = source.volume
        ? `, ${italic(source.volume)}${source.issue ? `(${source.issue})` : ''}`
        : ''
      const pages = source.pages ? `, ${pageRange(source.pages)}` : ''
      title = terminate(source.title)
      rest = [terminate(italic(source.journal) + volume + pages)]
      break
    }
    case 'video':
      title = terminate(`${italic(source.title)} [Video]`)
      rest = [terminate(source.platform ?? 'YouTube')]
      break
  }
  // With an author the order is author, date, title. Without one the title takes the author's place.
  const lead = author ? [author, date, title] : [title, date]
  return { reference: joinParts([...lead, ...rest, link], ' '), inText: inTextFor(source, options.page) }
}
