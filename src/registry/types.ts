/**
 * The registry is the single source of truth for every tool on kitdino.com.
 * It drives the pages, search, the sitemap and the "drop any file" router.
 *
 * Vocabulary:
 * - An **engine** is one piece of tool logic with one UI (for example `image-convert`).
 * - A **tool** is one page people land on. Several tools can open the same engine in
 *   different modes (`heic-to-jpg` and `png-to-webp` both open `image-convert`).
 */

export const CATEGORY_IDS = [
  'pdf',
  'image',
  'media',
  'convert',
  'writing',
  'latex',
  'study',
  'calc',
  'dev',
  'color',
  'generate',
  'privacy',
  'time',
] as const

export type CategoryId = (typeof CATEGORY_IDS)[number]

export interface Category {
  id: CategoryId
  name: string
  /** One short line shown under the category heading. */
  blurb: string
}

/** Launch priority: P0 ships on launch day, P1 if time allows, P2 later. */
export type Tier = 'P0' | 'P1' | 'P2'

/** `live` is listed and indexed; `beta` is listed with a badge; `soon` is hidden. */
export type Status = 'live' | 'beta' | 'soon'

export interface Tool {
  /** URL slug, unique across the site, kebab-case: `/<category>/<slug>`. */
  slug: string
  category: CategoryId
  /** Engine folder name under `src/<category>/`. */
  engine: string
  /** Engine mode this page opens, when the engine has several. */
  mode?: string
  /** Page title and card name, written the way people search ("Merge PDF"). */
  name: string
  /** One sentence, under 90 characters, shown on cards and in search. */
  summary: string
  /** Extra words people type for this tool ("combine", "join"). */
  keywords: readonly string[]
  /** File types the tool takes, as MIME types or extensions (`application/pdf`, `.heic`). */
  accepts?: readonly string[]
  tier: Tier
  status: Status
}
