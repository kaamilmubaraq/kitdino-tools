import { categories } from '../categories'
import type { Category, CategoryId, Tool } from '../types'
import { ar } from './ar'
import { de } from './de'
import { es } from './es'
import { fr } from './fr'
import { id } from './id'
import { it } from './it'
import { ja } from './ja'
import { ko } from './ko'
import { DEFAULT_LOCALE, type Locale } from './locales'
import { pl } from './pl'
import { pt } from './pt'
import { ru } from './ru'
import { th } from './th'
import { tr } from './tr'
import type { RegistryTranslation } from './types'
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
