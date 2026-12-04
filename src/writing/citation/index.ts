/**
 * Citation formatter: APA 7, MLA 9, Chicago 17 (notes-bibliography) and Harvard (Cite Them Right)
 * for books, web pages, journal articles and videos. Our own formatters, no citation library.
 *
 * Titles are printed exactly as typed, because a program cannot know which words are proper nouns.
 * Use `convertCase(title, 'sentence' | 'title')` from the text-case engine to offer the right case for a style.
 */
import { ToolError } from '@kitdino/tools/shared/errors'
import { formatApa } from './apa'
import { formatChicago } from './chicago'
import { formatHarvard } from './harvard'
import { formatMla } from './mla'
import { toHtml, toPlain } from './text'
import type { CitationOptions, CitationSource, CitationStyle, FormattedCitation } from './types'

export * from './crossref'
export * from './export'
export type * from './types'

export const CITATION_STYLES: readonly CitationStyle[] = ['apa7', 'mla9', 'chicago17', 'harvard']

const FORMATTERS = {
  apa7: formatApa,
  mla9: formatMla,
  chicago17: formatChicago,
  harvard: formatHarvard,
} as const

/** Formats one source in one style. Throws a `ToolError` when the title is empty. */
export const formatCitation = (
  source: CitationSource,
  style: CitationStyle,
  options: CitationOptions = {},
): FormattedCitation => {
  if (!source.title.trim()) throw new ToolError('Add a title to create the citation.', 'citation-no-title')
  const { reference, inText } = FORMATTERS[style](source, options)
  return {
    reference: toPlain(reference),
    referenceHtml: toHtml(reference),
    inText: toPlain(inText),
  }
}

const sortKey = (source: CitationSource): string => {
  const first = source.authors[0]
  const lead = first ? ('organization' in first ? first.organization : first.family) : source.title
  return lead.toLowerCase().replace(/^(?:the|a|an)\s+/u, '')
}

/** Orders sources the way a reference list is ordered: alphabetically by first author, else by title. */
export const sortSources = <T extends CitationSource>(sources: readonly T[]): T[] =>
  [...sources].sort(
    (a, b) => sortKey(a).localeCompare(sortKey(b)) || (a.published?.year ?? 0) - (b.published?.year ?? 0),
  )
