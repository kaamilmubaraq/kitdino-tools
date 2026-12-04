/** Turn a Crossref API response into a citation source. The network call itself is up to the page. */
import { ToolError } from '@kitdino/tools/shared/errors'
import type { BookSource, Contributor, JournalSource, PartialDate } from './types'

interface CrossrefAuthor {
  given?: string
  family?: string
  name?: string
}

/** The parts of `https://api.crossref.org/works/<doi>` (`message`) that we read. */
export interface CrossrefWork {
  type?: string
  title?: string[]
  author?: CrossrefAuthor[]
  'container-title'?: string[]
  volume?: string
  issue?: string
  page?: string
  publisher?: string
  DOI?: string
  URL?: string
  issued?: { 'date-parts'?: (number | null)[][] }
  'published-print'?: { 'date-parts'?: (number | null)[][] }
}

const toContributor = (author: CrossrefAuthor): Contributor | undefined => {
  if (author.family)
    return author.given ? { family: author.family, given: author.given } : { family: author.family }
  return author.name ? { organization: author.name } : undefined
}

const toDate = (work: CrossrefWork): PartialDate => {
  const [year, month, day] = (work.issued ?? work['published-print'])?.['date-parts']?.[0] ?? []
  return { ...(year ? { year } : {}), ...(month ? { month } : {}), ...(day ? { day } : {}) }
}

/** Maps a Crossref work to a journal article, or to a book when Crossref says it is one. */
export const sourceFromCrossref = (work: CrossrefWork): JournalSource | BookSource => {
  const title = work.title?.[0]?.trim()
  if (!title)
    throw new ToolError('That DOI has no title in Crossref. Enter the details by hand.', 'crossref-no-title')
  const base = {
    title,
    authors: (work.author ?? []).flatMap((author) => toContributor(author) ?? []),
    published: toDate(work),
    ...(work.URL ? { url: work.URL } : {}),
    ...(work.DOI ? { doi: work.DOI } : {}),
  }
  if (work.type === 'book' || work.type === 'monograph') {
    return { type: 'book', ...base, publisher: work.publisher ?? '' }
  }
  return {
    type: 'journal',
    ...base,
    journal: work['container-title']?.[0] ?? '',
    ...(work.volume ? { volume: work.volume } : {}),
    ...(work.issue ? { issue: work.issue } : {}),
    ...(work.page ? { pages: work.page } : {}),
  }
}
