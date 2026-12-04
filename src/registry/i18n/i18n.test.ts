import { categories, tools } from '../index'
import { DEFAULT_LOCALE, LOCALES, localizeCategory, localizeTool, registryTranslations } from './index'

const [firstTool] = tools
if (!firstTool) throw new Error('The registry has no tools')

describe('registry translations', () => {
  it('has one file per language', () => {
    expect(Object.keys(registryTranslations).sort()).toEqual([...LOCALES].sort())
  })

  it.each(LOCALES.filter((locale) => locale !== DEFAULT_LOCALE))(
    '%s only translates tools and categories that exist',
    (locale) => {
      const slugs = new Set(tools.map((tool) => tool.slug))
      const ids = new Set<string>(categories.map((category) => category.id))
      const { tools: translated, categories: translatedCategories } = registryTranslations[locale]
      for (const slug of Object.keys(translated)) expect(slugs.has(slug), slug).toBe(true)
      for (const id of Object.keys(translatedCategories)) expect(ids.has(id), id).toBe(true)
    },
  )

  it.each(LOCALES.filter((locale) => locale !== DEFAULT_LOCALE))(
    '%s keeps 3 to 6 keywords per tool',
    (locale) => {
      for (const [slug, text] of Object.entries(registryTranslations[locale].tools)) {
        if (text.keywords) {
          expect(text.keywords.length, slug).toBeGreaterThanOrEqual(3)
          expect(text.keywords.length, slug).toBeLessThanOrEqual(6)
        }
      }
    },
  )

  it('translates every tool and category in the pilot languages', () => {
    for (const locale of ['es', 'ja', 'ar'] as const) {
      const { tools: translated, categories: translatedCategories } = registryTranslations[locale]
      expect(
        tools.filter((tool) => !translated[tool.slug]?.name).map((tool) => tool.slug),
        locale,
      ).toEqual([])
      expect(
        categories.filter((category) => !translatedCategories[category.id]?.name),
        locale,
      ).toEqual([])
    }
  })
})

describe('localizeTool', () => {
  it('returns the English tool for the default language', () => {
    expect(localizeTool(firstTool, 'en')).toBe(firstTool)
  })

  it('falls back to English when a language has no text for the tool', () => {
    // Every language is translated today, so simulate one that is still missing this tool.
    const th = registryTranslations.th
    registryTranslations.th = { categories: th.categories, tools: {} }
    try {
      expect(localizeTool(firstTool, 'th').name).toBe(firstTool.name)
    } finally {
      registryTranslations.th = th
    }
  })

  it('uses the translated name, summary and keywords and keeps everything else', () => {
    const merge = tools.find((tool) => tool.slug === 'merge-pdf')
    if (!merge) throw new Error('merge-pdf is missing')
    const local = localizeTool(merge, 'es')
    expect(local.name).not.toBe(merge.name)
    expect(local.slug).toBe(merge.slug)
    expect(local.engine).toBe(merge.engine)
    expect(local.keywords.length).toBeGreaterThan(0)
  })

  it('keeps English for a field a translation leaves out', () => {
    const partial = { ...firstTool, slug: 'partial-test' }
    registryTranslations.fr.tools['partial-test'] = { name: 'Nom' }
    try {
      const local = localizeTool(partial, 'fr')
      expect(local.name).toBe('Nom')
      expect(local.summary).toBe(partial.summary)
      expect(local.keywords).toBe(partial.keywords)
    } finally {
      delete registryTranslations.fr.tools['partial-test']
    }
  })
})

describe('localizeCategory', () => {
  const [pdf] = categories

  it('translates the name and blurb', () => {
    if (!pdf) throw new Error('No categories')
    expect(localizeCategory(pdf, 'ja').blurb).not.toBe(pdf.blurb)
  })

  it('returns English for the default language and for a language that lacks the category', () => {
    if (!pdf) throw new Error('No categories')
    expect(localizeCategory(pdf, 'en')).toBe(pdf)
    // Every language is translated today, so simulate one that is still missing this category.
    const de = registryTranslations.de
    registryTranslations.de = { categories: {}, tools: de.tools }
    try {
      expect(localizeCategory(pdf, 'de')).toEqual(pdf)
    } finally {
      registryTranslations.de = de
    }
  })
})
