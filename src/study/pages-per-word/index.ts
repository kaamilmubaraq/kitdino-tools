/** How many pages a word count fills, and how many words a page count needs. Typical double-spaced essay settings. */
import { ToolError } from '@kitdino/tools/shared/errors'

export type Spacing = 'single' | 'one-and-half' | 'double'
export type FontSetting = 'times-12' | 'arial-11' | 'calibri-11' | 'courier-12'

/** Words per page with 1 inch margins, from common word processor output. */
const WORDS_PER_PAGE: Record<FontSetting, Record<Spacing, number>> = {
  'times-12': { single: 500, 'one-and-half': 375, double: 250 },
  'arial-11': { single: 480, 'one-and-half': 350, double: 240 },
  'calibri-11': { single: 550, 'one-and-half': 400, double: 275 },
  'courier-12': { single: 400, 'one-and-half': 300, double: 200 },
}

export interface PageSettings {
  font?: FontSetting
  spacing?: Spacing
}

const wordsPerPage = ({ font = 'times-12', spacing = 'double' }: PageSettings): number =>
  WORDS_PER_PAGE[font][spacing]

const check = (value: number, what: string) => {
  if (!Number.isFinite(value) || value < 0)
    throw new ToolError(`Enter ${what} as a number that is 0 or more.`, 'pages-bad-number')
}

/** Pages for a number of words, rounded to one decimal. */
export const wordsToPages = (words: number, settings: PageSettings = {}): number => {
  check(words, 'the words')
  return Math.round((words / wordsPerPage(settings)) * 10) / 10
}

/** Words that fill a number of pages. */
export const pagesToWords = (pages: number, settings: PageSettings = {}): number => {
  check(pages, 'the pages')
  return Math.round(pages * wordsPerPage(settings))
}
