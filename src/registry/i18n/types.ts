import type { CategoryId } from '../types'

/** The words of one tool in one language. Any field you leave out falls back to English. */
export interface ToolText {
  /** Page title and card name, in the words people type into Google in that language. */
  name?: string
  /** One short sentence for cards and search. */
  summary?: string
  /** Real local search phrases (3 to 6), not a translation of the English keyword list. */
  keywords?: readonly string[]
}

export interface CategoryText {
  name?: string
  blurb?: string
}

/**
 * One language's registry text. Both maps are partial: whatever is missing shows in English.
 * `tools` is keyed by tool slug (the slug itself is never translated).
 */
export interface RegistryTranslation {
  categories: Partial<Record<CategoryId, CategoryText>>
  tools: Record<string, ToolText>
}
