import { ToolError } from '../../shared/errors'
import { buildToc, extractHeadings, extractLinks, headingId, renderMarkdown } from './index'

describe('renderMarkdown', () => {
  it('renders common markdown with heading ids', async () => {
    const html = await renderMarkdown('# Hello, World!\n\nSome **bold** text.\n\n- one\n- two')
    expect(html).toContain('<h1 id="hello-world">Hello, World!</h1>')
    expect(html).toContain('<strong>bold</strong>')
    expect(html).toContain('<li>two</li>')
  })

  it('escapes raw HTML by default', async () => {
    const html = await renderMarkdown('<script>alert(1)</script>\n\n<img src=x onerror=alert(1)>')
    expect(html).not.toContain('<script>')
    expect(html).not.toContain('<img')
  })

  it('does not link javascript: URLs', async () => {
    expect(await renderMarkdown('[x](javascript:alert(1))')).not.toContain('href="javascript')
  })

  it('refuses raw HTML when it cannot sanitise it (no browser DOM)', async () => {
    await expect(renderMarkdown('<b>hi</b>', { allowHtml: true })).rejects.toThrow(ToolError)
  })

  it('links bare URLs and handles empty input', async () => {
    expect(await renderMarkdown('see https://example.com now')).toContain('<a href="https://example.com">')
    expect(await renderMarkdown('')).toBe('')
  })

  it('gives repeated headings unique ids', async () => {
    const headings = await extractHeadings('# A\n## A\n## A')
    expect(headings.map((h) => h.id)).toEqual(['a', 'a-1', 'a-2'])
  })
})

describe('markdown helpers', () => {
  it('builds a table of contents with nesting', async () => {
    expect(await buildToc('# Title\n## Part one\n### Deep\n#### Too deep')).toBe(
      '- [Title](#title)\n  - [Part one](#part-one)\n    - [Deep](#deep)',
    )
  })

  it('extracts links with their text', async () => {
    expect(
      await extractLinks('A [site](https://a.com) and **[bold](https://b.com "t")** and https://c.com'),
    ).toEqual([
      { text: 'site', url: 'https://a.com' },
      { text: 'bold', url: 'https://b.com' },
      { text: 'https://c.com', url: 'https://c.com' },
    ])
  })

  it('makes ids from accented text', () => {
    expect(headingId('Crème Brûlée!')).toBe('creme-brulee')
  })
})
