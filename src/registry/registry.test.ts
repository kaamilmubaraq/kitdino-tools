import { CATEGORY_IDS, categories, tools } from './index'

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
