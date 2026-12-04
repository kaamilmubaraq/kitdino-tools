import { CATEGORY_IDS, categories, tools, toolsIn } from './index'
import { byPopularity, POPULARITY } from './popularity'

describe('registry', () => {
  it('has one category entry per category id', () => {
    expect(categories.map((category) => category.id)).toEqual([...CATEGORY_IDS])
  })

  it('has unique, kebab-case slugs', () => {
    const slugs = tools.map((tool) => tool.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('keeps summaries short enough for a card', () => {
    for (const tool of tools) expect(tool.summary.length, tool.slug).toBeLessThanOrEqual(90)
  })
})

describe('popularity order', () => {
  it('puts the most popular tool first in its category', () => {
    expect(toolsIn('pdf')[0]?.slug).toBe('merge-pdf')
    expect(toolsIn('calc')[0]?.slug).toBe('percentage-calculator')
  })

  it('keeps unlisted tools in registry order, after the listed ones', () => {
    const items = [{ slug: 'b' }, { slug: 'merge-pdf' }, { slug: 'a' }]
    expect(byPopularity('pdf', items).map((item) => item.slug)).toEqual(['merge-pdf', 'b', 'a'])
  })

  it('names only tools that exist in that category', () => {
    for (const [category, slugs] of Object.entries(POPULARITY)) {
      for (const slug of slugs ?? [])
        expect(tools.find((tool) => tool.slug === slug)?.category, slug).toBe(category)
    }
  })
})
