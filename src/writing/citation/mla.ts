/** MLA 9th edition. Titles are printed as entered; type them in title case. */

import {
  bareUrl,
  doiUrl,
  inTextNames,
  invertedName,
  italic,
  joinParts,
  monthAbbreviation,
  naturalName,
  pageRange,
  shortTitle,
  terminate,
} from './text'
import type { CitationOptions, CitationSource, Contributor, PartialDate } from './types'

/** "Smith, John", "Smith, John, and Anna Doe", "Smith, John, et al." */
const authorList = (authors: readonly Contributor[]): string => {
  const [first, second] = authors
  if (!first) return ''
  if (authors.length === 1) return invertedName(first)
  if (authors.length === 2 && second) return `${invertedName(first)}, and ${naturalName(second)}`
  return `${invertedName(first)}, et al.`
}

/** "5 Mar. 2020", "Mar. 2020" or "2020". */
const dateText = (date: PartialDate | undefined): string | undefined => {
  if (!date?.year) return undefined
  return joinParts(
    [date.month && date.day ? String(date.day) : '', monthAbbreviation(date), String(date.year)],
    ' ',
  )
}

const inTextFor = (source: CitationSource, page?: string): string => {
  const who =
    source.authors.length > 0
      ? inTextNames(source.authors, 'and', 3)
      : source.type === 'book' || source.type === 'website'
        ? italic(shortTitle(source.title))
        : `“${shortTitle(source.title)}”`
  return `(${who}${page ? ` ${pageRange(page)}` : ''})`
}

export const formatMla = (source: CitationSource, options: CitationOptions = {}) => {
  const author = source.authors.length > 0 ? terminate(authorList(source.authors)) : undefined
  const date = dateText(source.published)
  const link =
    source.type === 'journal' && source.doi
      ? bareUrl(doiUrl(source.doi))
      : source.url
        ? bareUrl(source.url)
        : undefined
  let entry: string
  switch (source.type) {
    case 'book':
      entry = joinParts(
        [
          terminate(italic(source.title)),
          terminate(
            joinParts(
              [
                source.edition ? `${source.edition} ed.` : '',
                source.publisher,
                source.published?.year ? String(source.published.year) : '',
              ],
              ', ',
            ),
          ),
        ],
        ' ',
      )
      break
    case 'website':
      entry = joinParts(
        [
          `“${terminate(source.title)}”`,
          terminate(joinParts([source.siteName ? italic(source.siteName) : '', date, link], ', ')),
          accessedText(source),
        ],
        ' ',
      )
      break
    case 'journal': {
      const details = joinParts(
        [
          italic(source.journal),
          source.volume ? `vol. ${source.volume}` : '',
          source.issue ? `no. ${source.issue}` : '',
          source.published?.year ? String(source.published.year) : '',
          source.pages ? `${/[-–—]/u.test(source.pages) ? 'pp.' : 'p.'} ${pageRange(source.pages, '-')}` : '',
          link,
        ],
        ', ',
      )
      entry = joinParts([`“${terminate(source.title)}”`, terminate(details)], ' ')
      break
    }
    case 'video':
      entry = joinParts(
        [
          `“${terminate(source.title)}”`,
          terminate(joinParts([italic(source.platform ?? 'YouTube'), date, link], ', ')),
        ],
        ' ',
      )
      break
  }
  return { reference: joinParts([author, entry], ' '), inText: inTextFor(source, options.page) }
}

/** "Accessed 5 Mar. 2024." for web pages that were read on a known date. */
const accessedText = (source: CitationSource): string | undefined => {
  const accessed = dateText(source.accessed)
  return accessed ? `Accessed ${accessed}.` : undefined
}
