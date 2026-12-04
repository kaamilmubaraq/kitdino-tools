/**
 * Markdown to safe HTML (markdown-it, MIT) with an optional DOMPurify pass (Apache-2.0 / MPL-2.0).
 * Libraries load on first use.
 *
 * Safety: raw HTML in the markdown is escaped unless `allowHtml` is set. With `allowHtml` the
 * result always goes through DOMPurify, which needs a browser DOM; without one the call throws
 * instead of returning unsanitised HTML.
 */
import { ToolError } from '../../shared/errors'

export interface MarkdownOptions {
  /** Let raw HTML inside the markdown through (after sanitising). Default false. */
  allowHtml?: boolean
  /** Turn single line breaks into `<br>`. Default false. */
  breaks?: boolean
  /** Turn bare URLs into links. Default true. */
  linkify?: boolean
}

export interface Heading {
  level: number
  text: string
  /** The `id` given to the heading in the HTML, for in-page links. */
  id: string
}

/** Lowercase, dash-separated id for a heading: "Hello, World!" becomes "hello-world". */
export const headingId = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/gu, '')

const createParser = async (options: MarkdownOptions) => {
  const { default: MarkdownIt } = await import('markdown-it')
  return new MarkdownIt({
    html: options.allowHtml ?? false,
    breaks: options.breaks ?? false,
    linkify: options.linkify ?? true,
  })
}

/** Renders markdown to HTML that is safe to put in a page. Throws a `ToolError` if it cannot sanitise. */
export const renderMarkdown = async (source: string, options: MarkdownOptions = {}): Promise<string> => {
  const parser = await createParser(options)
  const seen = new Map<string, number>()
  parser.renderer.rules.heading_open = (tokens, index, _options, _env, self) => {
    const token = tokens[index]!
    const base = headingId(tokens[index + 1]?.content ?? '') || 'section'
    const used = seen.get(base) ?? 0
    seen.set(base, used + 1)
    token.attrSet('id', used === 0 ? base : `${base}-${used}`)
    return self.renderToken(tokens, index, _options)
  }
  const html = parser.render(source)

  const { default: DOMPurify } = await import('dompurify')
  if (DOMPurify.isSupported) return DOMPurify.sanitize(html, { USE_PROFILES: { html: true } })
  if (options.allowHtml) {
    throw new ToolError(
      'This browser cannot clean raw HTML safely, so it was not rendered.',
      'markdown-no-sanitizer',
    )
  }
  return html // markdown-it escaped every raw tag, so this is already safe.
}

/** The headings of a markdown document, in order, with the ids `renderMarkdown` gives them. */
export const extractHeadings = async (source: string): Promise<Heading[]> => {
  const parser = await createParser({})
  const seen = new Map<string, number>()
  const tokens = parser.parse(source, {})
  return tokens.flatMap((token, index) => {
    if (token.type !== 'heading_open') return []
    const text = tokens[index + 1]?.content ?? ''
    const base = headingId(text) || 'section'
    const used = seen.get(base) ?? 0
    seen.set(base, used + 1)
    return [{ level: Number(token.tag.slice(1)), text, id: used === 0 ? base : `${base}-${used}` }]
  })
}

/** A table of contents as a nested markdown list, ready to paste at the top of a document. */
export const buildToc = async (source: string, maxLevel = 3): Promise<string> => {
  const headings = (await extractHeadings(source)).filter((heading) => heading.level <= maxLevel)
  const top = Math.min(...headings.map((heading) => heading.level))
  return headings.map((h) => `${'  '.repeat(h.level - top)}- [${h.text}](#${h.id})`).join('\n')
}

export interface MarkdownLink {
  text: string
  url: string
}

/** Every link in a markdown document, including autolinked bare URLs. */
export const extractLinks = async (source: string): Promise<MarkdownLink[]> => {
  const parser = await createParser({})
  const links: MarkdownLink[] = []
  const visit = (tokens: ReturnType<typeof parser.parse>) => {
    for (const [index, token] of tokens.entries()) {
      if (token.children) visit(token.children)
      if (token.type !== 'link_open') continue
      let text = ''
      for (let next = index + 1; tokens[next] && tokens[next]!.type !== 'link_close'; next++)
        text += tokens[next]!.content
      links.push({ text, url: String(token.attrGet('href') ?? '') })
    }
  }
  visit(parser.parse(source, {}))
  return links
}
