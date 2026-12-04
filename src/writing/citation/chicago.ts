/** Chicago 17th edition, notes-bibliography system. Titles are printed as entered; type them in headline case. */

import {
  inTextNames,
  invertedName,
  italic,
  joinNames,
  joinParts,
  linkOf,
  monthName,
  naturalName,
  pageRange,
  shortTitle,
  terminate,
} from './text'
import type { CitationOptions, CitationSource, Contributor, PartialDate } from './types'

/** First author inverted, the rest in normal order. Eleven or more authors: the first seven and "et al." */
const authorList = (authors: readonly Contributor[]): string => {
  const names = authors.map((author, index) => (index === 0 ? invertedName(author) : naturalName(author)))
  if (names.length > 10) return `${names.slice(0, 7).join(', ')}, et al.`
  // Chicago keeps the comma before "and" even for two authors, because the first name is inverted.
  return names.length === 2 ? `${names[0]}, and ${names[1]}` : joinNames(names, 'and', true)
}

/** "March 5, 2020", "March 2020" or "2020". */
const dateText = (date: PartialDate | undefined): string | undefined => {
  if (!date?.year) return undefined
  const month = monthName(date)
  if (!month) return String(date.year)
  return date.day ? `${month} ${date.day}, ${date.year}` : `${month} ${date.year}`
}

/** The short form of a note: "Smith and Jones, *Short Title*, 45." */
const shortNote = (source: CitationSource, page?: string): string => {
  const who = source.authors.length > 0 ? `${inTextNames(source.authors, 'and', 4)}, ` : ''
  const short = shortTitle(source.title)
  const quoted = source.type === 'website' || source.type === 'journal'
  const title = quoted ? `“${short}${page ? ',' : '.'}”` : italic(short)
  const tail = page ? `${quoted ? ' ' : ', '}${pageRange(page)}.` : quoted ? '' : '.'
  return `${who}${title}${tail}`
}

export const formatChicago = (source: CitationSource, options: CitationOptions = {}) => {
  const author = source.authors.length > 0 ? terminate(authorList(source.authors)) : undefined
  const date = dateText(source.published)
  const link = linkOf(source)
  let entry: string
  switch (source.type) {
    case 'book': {
      const publication = joinParts(
        [
          source.place ? `${source.place}: ${source.publisher}` : source.publisher,
          source.published?.year ? String(source.published.year) : '',
        ],
        ', ',
      )
      entry = joinParts(
        [
          terminate(italic(source.title)),
          source.edition ? `${source.edition} ed.` : '',
          terminate(publication),
          link ? terminate(link) : '',
        ],
        ' ',
      )
      break
    }
    case 'website':
      entry = joinParts(
        [
          `“${terminate(source.title)}”`,
          source.siteName ? terminate(source.siteName) : '',
          date ? terminate(date) : '',
          link ? terminate(link) : '',
        ],
        ' ',
      )
      break
    case 'journal': {
      const volume = joinParts(
        [source.volume ? ` ${source.volume}` : '', source.issue ? ` no. ${source.issue}` : ''],
        ',',
      )
      const year = source.published?.year ? ` (${source.published.year})` : ''
      const pages = source.pages ? `: ${pageRange(source.pages)}` : ''
      entry = joinParts(
        [
          `“${terminate(source.title)}”`,
          terminate(`${italic(source.journal)}${volume}${year}${pages}`),
          link ? terminate(link) : '',
        ],
        ' ',
      )
      break
    }
    case 'video':
      entry = joinParts(
        [
          `“${terminate(source.title)}”`,
          terminate(`${source.platform ?? 'YouTube'} video`),
          date ? terminate(date) : '',
          link ? terminate(link) : '',
        ],
        ' ',
      )
      break
  }
  return { reference: joinParts([author, entry], ' '), inText: shortNote(source, options.page) }
}
