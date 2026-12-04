/** Small text helpers shared by the citation styles. */
import type { Contributor, Organization, PartialDate, Person } from './types'

/** Private-use characters that mark italic text inside a built string. */
const ITALIC_START = ''
const ITALIC_END = ''

export const italic = (text: string): string => `${ITALIC_START}${text}${ITALIC_END}`

export const toPlain = (marked: string): string =>
  marked.replaceAll(ITALIC_START, '').replaceAll(ITALIC_END, '')

const escapeHtml = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export const toHtml = (marked: string): string =>
  escapeHtml(marked).replaceAll(ITALIC_START, '<em>').replaceAll(ITALIC_END, '</em>')

/** Adds a full stop unless the text already ends with `.`, `?` or `!` (ignoring closing marks). */
export const terminate = (text: string): string => {
  const trimmed = text.trim()
  const bare = trimmed.replace(new RegExp(`[${ITALIC_END}”’"']+$`, 'u'), '')
  return /[.?!]$/u.test(bare) ? trimmed : `${trimmed}.`
}

/** Joins the non-empty pieces with a separator. */
export const joinParts = (parts: readonly (string | undefined | false)[], separator: string): string =>
  parts.filter((part): part is string => Boolean(part)).join(separator)

export const isOrganization = (contributor: Contributor): contributor is Organization =>
  'organization' in contributor

/** "Jean-Paul Marie" becomes "J.-P. M." */
export const initials = (given = ''): string =>
  given
    .split(/\s+/u)
    .filter(Boolean)
    .map((name) =>
      name
        .split('-')
        .map((part) => `${part.charAt(0).toUpperCase()}.`)
        .join('-'),
    )
    .join(' ')

export const familyName = (contributor: Contributor): string =>
  isOrganization(contributor) ? contributor.organization : contributor.family

const named = (contributor: Contributor): Person | undefined =>
  isOrganization(contributor) ? undefined : contributor

/** "Family, Given" */
export const invertedName = (contributor: Contributor): string => {
  const person = named(contributor)
  return person?.given ? `${person.family}, ${person.given}` : familyName(contributor)
}

/** "Given Family" */
export const naturalName = (contributor: Contributor): string => {
  const person = named(contributor)
  return person?.given ? `${person.given} ${person.family}` : familyName(contributor)
}

/** "Family, G. M." */
export const initialedName = (contributor: Contributor): string => {
  const person = named(contributor)
  return person?.given ? `${person.family}, ${initials(person.given)}` : familyName(contributor)
}

/** "A, B and C" or "A, B, and C" (with `oxford`). Two names get no comma. */
export const joinNames = (names: readonly string[], and: string, oxford: boolean): string => {
  if (names.length <= 1) return names.join('')
  if (names.length === 2) return `${names[0]} ${and} ${names[1]}`
  return `${names.slice(0, -1).join(', ')}${oxford ? ',' : ''} ${and} ${names[names.length - 1]}`
}

/** Family names for an in-text citation: "Smith", "Smith and Jones", or "Smith et al." */
export const inTextNames = (authors: readonly Contributor[], and: string, etAlFrom: number): string => {
  const names = authors.map(familyName)
  return names.length >= etAlFrom ? `${names[0]} et al.` : joinNames(names, and, false)
}

/** First four words of a title, for short in-text references. */
export const shortTitle = (title: string): string => {
  const words = title.trim().split(/\s+/u)
  const short = words
    .slice(0, 4)
    .join(' ')
    .replace(/[,:;.]+$/u, '')
  return words.length > 4 ? `${short}...` : short
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const

/** MLA abbreviates months: "Sept.", "Mar." and so on; May, June and July stay whole. */
const MONTH_ABBREVIATIONS = [
  'Jan.',
  'Feb.',
  'Mar.',
  'Apr.',
  'May',
  'June',
  'July',
  'Aug.',
  'Sept.',
  'Oct.',
  'Nov.',
  'Dec.',
] as const

export const monthName = (date: PartialDate | undefined): string | undefined =>
  date?.month ? MONTH_NAMES[date.month - 1] : undefined

export const monthAbbreviation = (date: PartialDate | undefined): string | undefined =>
  date?.month ? MONTH_ABBREVIATIONS[date.month - 1] : undefined

/** Page range with an en dash: "45-67" becomes "45–67". */
export const pageRange = (pages: string, dash = '–'): string => pages.replace(/\s*[-–—]\s*/u, dash)

export const isPageRange = (pages: string): boolean => /[-–—]/u.test(pages)

/** A DOI as a link: accepts "10.1000/xyz", "doi:10.1000/xyz" or a full doi.org link. */
export const doiUrl = (doi: string): string =>
  `https://doi.org/${doi.replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/iu, '')}`

/** The link to cite: the DOI wins over the plain URL. */
export const linkOf = (source: { doi?: string; url?: string }): string | undefined =>
  source.doi ? doiUrl(source.doi) : source.url

/** A link without `https://` or a trailing slash, as MLA prints it. */
export const bareUrl = (url: string): string => url.replace(/^https?:\/\//iu, '').replace(/\/$/u, '')
