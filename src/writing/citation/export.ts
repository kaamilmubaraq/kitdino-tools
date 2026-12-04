/** Export sources for reference managers: BibTeX (Zotero, LaTeX) and RIS (Zotero, Mendeley, EndNote). */

import { doiUrl, familyName, invertedName, isOrganization } from './text'
import type { CitationSource, Contributor } from './types'

const BIBTEX_TYPES = { book: 'book', website: 'misc', journal: 'article', video: 'misc' } as const

const escapeBibtex = (value: string): string => value.replace(/[&%$#_{}]/gu, (char) => `\\${char}`)

/** Citation key like `smith2020data`: first author, year, first long word of the title. */
export const bibtexKey = (source: CitationSource): string => {
  const first = source.authors[0]
  const author = (first ? familyName(first) : 'anon').toLowerCase().replace(/[^a-z0-9]/gu, '')
  const word = source.title.toLowerCase().match(/[a-z0-9]{4,}/u)?.[0] ?? ''
  return `${author}${source.published?.year ?? ''}${word}`
}

const bibtexAuthors = (authors: readonly Contributor[]): string =>
  authors.map((a) => (isOrganization(a) ? `{${a.organization}}` : invertedName(a))).join(' and ')

/** One BibTeX entry. */
export const toBibtex = (source: CitationSource): string => {
  const fields: [string, string | undefined][] = [
    ['author', source.authors.length > 0 ? bibtexAuthors(source.authors) : undefined],
    ['title', source.title],
    ['year', source.published?.year?.toString()],
    ['month', source.published?.month?.toString()],
    ['url', source.url],
  ]
  if (source.type === 'book')
    fields.push(['publisher', source.publisher], ['address', source.place], ['edition', source.edition])
  if (source.type === 'journal') {
    fields.push(
      ['journal', source.journal],
      ['volume', source.volume],
      ['number', source.issue],
      ['pages', source.pages?.replace(/\s*[-–—]\s*/u, '--')],
    )
  }
  if (source.type === 'website') fields.push(['howpublished', source.siteName])
  if (source.type === 'video') fields.push(['howpublished', source.platform ?? 'YouTube'])
  if ('doi' in source && source.doi) fields.push(['doi', doiUrl(source.doi).replace('https://doi.org/', '')])
  const body = fields
    .filter((field): field is [string, string] => Boolean(field[1]))
    .map(
      ([name, value]) => `  ${name} = {${name === 'author' || name === 'url' ? value : escapeBibtex(value)}}`,
    )
  return `@${BIBTEX_TYPES[source.type]}{${bibtexKey(source)},\n${body.join(',\n')}\n}`
}

const RIS_TYPES = { book: 'BOOK', website: 'ELEC', journal: 'JOUR', video: 'VIDEO' } as const

/** One RIS record. */
export const toRis = (source: CitationSource): string => {
  const lines: [string, string | undefined][] = [['TY', RIS_TYPES[source.type]]]
  for (const author of source.authors) lines.push(['AU', invertedName(author)])
  lines.push(['TI', source.title], ['PY', source.published?.year?.toString()], ['UR', source.url])
  if (source.type === 'book')
    lines.push(['PB', source.publisher], ['CY', source.place], ['ET', source.edition])
  if (source.type === 'website') lines.push(['T2', source.siteName])
  if (source.type === 'video') lines.push(['T2', source.platform ?? 'YouTube'])
  if (source.type === 'journal') {
    const [start, end] = (source.pages ?? '').split(/\s*[-–—]\s*/u)
    lines.push(
      ['JO', source.journal],
      ['VL', source.volume],
      ['IS', source.issue],
      ['SP', start],
      ['EP', end],
    )
  }
  if ('doi' in source && source.doi) lines.push(['DO', doiUrl(source.doi).replace('https://doi.org/', '')])
  lines.push(['ER', ''])
  return lines
    .filter(([tag, value]) => value !== undefined && (value !== '' || tag === 'ER'))
    .map(([tag, value]) => `${tag}  - ${value}`)
    .join('\n')
}
