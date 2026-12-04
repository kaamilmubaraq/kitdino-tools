import { ToolError } from '../../shared/errors'
import { buildUtmUrl, parseUtm, stripTracking } from './index'

describe('buildUtmUrl', () => {
  it('adds parameters, lower-cases them and keeps existing ones', () => {
    expect(
      buildUtmUrl('example.com/page?ref=1#top', {
        source: 'News Letter',
        medium: 'Email',
        campaign: 'Spring Sale',
      }),
    ).toBe(
      'https://example.com/page?ref=1&utm_source=news+letter&utm_medium=email&utm_campaign=spring+sale#top',
    )
  })

  it('can keep the case, and replaces earlier utm values', () => {
    expect(
      buildUtmUrl('https://x.com/?utm_source=old', { source: 'New', content: 'Ad1' }, { lowercase: false }),
    ).toBe('https://x.com/?utm_source=New&utm_content=Ad1')
  })

  it('needs a source and a real address', () => {
    expect(() => buildUtmUrl('https://x.com', { source: ' ' })).toThrowError(ToolError)
    expect(() => buildUtmUrl('', { source: 'a' })).toThrowError(ToolError)
    expect(() => buildUtmUrl('http://', { source: 'a' })).toThrowError(ToolError)
    expect(() => buildUtmUrl('not a url', { source: 'a' })).toThrowError(ToolError)
    expect(() => buildUtmUrl('hello', { source: 'a' })).toThrowError(ToolError)
    expect(buildUtmUrl('localhost:3000/x', { source: 'a' })).toBe('https://localhost:3000/x?utm_source=a')
  })
})

describe('stripTracking / parseUtm', () => {
  it('removes tracking parameters and lists them', () => {
    expect(stripTracking('https://x.com/a?id=5&utm_source=a&fbclid=abc&utm_medium=b#h')).toEqual({
      url: 'https://x.com/a?id=5#h',
      removed: ['utm_source', 'fbclid', 'utm_medium'],
    })
    expect(stripTracking('https://x.com/a')).toEqual({ url: 'https://x.com/a', removed: [] })
  })

  it('reads utm values', () => {
    expect(parseUtm('https://x.com/?utm_source=a&utm_campaign=b&q=1')).toEqual({ source: 'a', campaign: 'b' })
  })
})
