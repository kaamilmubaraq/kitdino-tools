import { categories } from '../categories'
import type { Category, CategoryId, Tool } from '../types'
import { am } from './am'
import { ar } from './ar'
import { az } from './az'
import { bg } from './bg'
import { bn } from './bn'
import { cs } from './cs'
import { da } from './da'
import { de } from './de'
import { el } from './el'
import { es } from './es'
import { fa } from './fa'
import { fi } from './fi'
import { fr } from './fr'
import { he } from './he'
import { hr } from './hr'
import { hu } from './hu'
import { hy } from './hy'
import { id } from './id'
import { it } from './it'
import { ja } from './ja'
import { ka } from './ka'
import { km } from './km'
import { ko } from './ko'
import { DEFAULT_LOCALE, type Locale } from './locales'
import { lt } from './lt'
import { ms } from './ms'
import { my } from './my'
import { nb } from './nb'
import { ne } from './ne'
import { nl } from './nl'
import { pl } from './pl'
import { pt } from './pt'
import { ro } from './ro'
import { ru } from './ru'
import { sk } from './sk'
import { sr } from './sr'
import { sv } from './sv'
import { th } from './th'
import { tr } from './tr'
import type { RegistryTranslation } from './types'
import { uk } from './uk'
import { uz } from './uz'
import { vi } from './vi'
import { zh } from './zh'
import { zhTw } from './zh-tw'

export * from './locales'
export type { CategoryText, RegistryTranslation, ToolText } from './types'

const empty: RegistryTranslation = { categories: {}, tools: {} }

/** English is the registry itself, so it has no translation file. */
export const registryTranslations: Record<Locale, RegistryTranslation> = {
  en: empty,
  es,
  pt,
  fr,
  de,
  it,
  pl,
  tr,
  ru,
  ar,
  ja,
  ko,
  zh,
  'zh-tw': zhTw,
  id,
  vi,
  th,
  bn,
  fa,
  uk,
  nl,
  ro,
  ms,
  cs,
  el,
  hu,
  sv,
  he,
  uz,
  ne,
  da,
  bg,
  az,
  sr,
  my,
  km,
  fi,
  am,
  sk,
  nb,
  hr,
  lt,
  hy,
  ka,
}

/** A tool with its name, summary and keywords in `locale`. Missing fields stay English. */
export const localizeTool = <T extends Tool>(tool: T, locale: Locale): T => {
  if (locale === DEFAULT_LOCALE) return tool
  const text = registryTranslations[locale].tools[tool.slug]
  if (!text) return tool
  return {
    ...tool,
    name: text.name || tool.name,
    summary: text.summary || tool.summary,
    keywords: text.keywords?.length ? text.keywords : tool.keywords,
  }
}

/** A category with its name and blurb in `locale`. Missing fields stay English. */
export const localizeCategory = (category: Category, locale: Locale): Category => {
  if (locale === DEFAULT_LOCALE) return category
  const text = registryTranslations[locale].categories[category.id]
  if (!text) return category
  return { ...category, name: text.name || category.name, blurb: text.blurb || category.blurb }
}

export const localizedCategories = (locale: Locale): readonly Category[] =>
  categories.map((category) => localizeCategory(category, locale))

export const localizedCategory = (categoryId: CategoryId, locale: Locale): Category => {
  const category = categories.find((c) => c.id === categoryId)
  if (!category) throw new Error(`Unknown category: ${categoryId}`)
  return localizeCategory(category, locale)
}
