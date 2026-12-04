/** Harvard referencing in the "Cite Them Right" style. Titles are printed as entered. */

import {
  initialedName,
  inTextNames,
  isPageRange,
  italic,
  joinNames,
  joinParts,
  linkOf,
  monthName,
  pageRange,
  terminate,
} from './text'
import type { CitationOptions, CitationSource, Contributor, PartialDate } from './types'

/** "Smith, J., Jones, A. and Lee, B." Four or more authors: "Smith, J. et al." */
const authorList = (authors: readonly Contributor[]): string => {
  const names = authors.map(initialedName)
  return names.length >= 4 ? `${names[0]} et al.` : joinNames(names, 'and', false)
}

/** "5 March 2024" */
const accessedText = (date: PartialDate | undefined): string | undefined => {
  if (!date?.year) return undefined
  return joinParts([date.day ? String(date.day) : '', monthName(date), String(date.year)], ' ')
}

export const formatHarvard = (source: CitationSource, options: CitationOptions = {}) => {
  const year = source.published?.year ? String(source.published.year) : 'no date'
  const who = source.authors.length > 0 ? authorList(source.authors) : undefined
  const link = linkOf(source)
  const accessed = accessedText(source.accessed)
  const available = link ? `Available at: ${link}${accessed ? ` (Accessed: ${accessed})` : ''}.` : undefined
  let title: string
  let rest: (string | undefined)[]
  switch (source.type) {
    case 'book':
      title = italic(source.title)
      rest = [
        source.edition ? `${source.edition} edn.` : undefined,
        terminate(source.place ? `${source.place}: ${source.publisher}` : source.publisher),
        available,
      ]
      break
    case 'website':
      title = italic(source.title)
      rest = [available]
      break
    case 'journal': {
      const volume = source.volume ? `, ${source.volume}${source.issue ? `(${source.issue})` : ''}` : ''
      const pages = source.pages
        ? `, ${isPageRange(source.pages) ? 'pp.' : 'p.'} ${pageRange(source.pages)}`
        : ''
      title = `‘${source.title.replace(/[.,]+$/u, '')}’`
      rest = [terminate(`${italic(source.journal)}${volume}${pages}`), available]
      break
    }
    case 'video':
      title = `${italic(source.title)} [Video]`
      rest = [source.platform ? terminate(source.platform) : undefined, available]
      break
  }
  // "Smith, J. (2020) Title." with an author; "Title (2020) Publisher." without one.
  const titleText = source.type === 'journal' ? `${title},` : terminate(title)
  const reference = who
    ? joinParts([`${who} (${year})`, titleText, ...rest], ' ')
    : joinParts([`${title} (${year})`, ...rest], ' ')
  const page = options.page ? `, ${isPageRange(options.page) ? 'pp.' : 'p.'} ${pageRange(options.page)}` : ''
  const inTextWho = who ? inTextNames(source.authors, 'and', 4) : title
  return { reference, inText: `(${inTextWho}, ${year}${page})` }
}
