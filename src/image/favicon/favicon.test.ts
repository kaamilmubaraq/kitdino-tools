import { buildHeadSnippet, buildManifest, FAVICON_PNGS, resolveFaviconOptions } from './index'

describe('favicon set', () => {
  it('lists the sizes every site needs', () => {
    expect(FAVICON_PNGS.map((icon) => icon.size)).toEqual([16, 32, 180, 192, 512])
    expect(FAVICON_PNGS.find((icon) => icon.name === 'apple-touch-icon.png')?.opaque).toBe(true)
  })

  it('writes a manifest that points at the base path', () => {
    const manifest = JSON.parse(
      buildManifest({ name: 'Cat Shop', shortName: 'Cats', themeColor: '#112233', basePath: 'assets/icons' }),
    )
    expect(manifest.name).toBe('Cat Shop')
    expect(manifest.short_name).toBe('Cats')
    expect(manifest.theme_color).toBe('#112233')
    expect(manifest.icons).toEqual([
      { src: '/assets/icons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/assets/icons/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ])
  })

  it('writes head links', () => {
    const snippet = buildHeadSnippet()
    expect(snippet).toContain('<link rel="icon" href="/favicon.ico" sizes="48x48">')
    expect(snippet).toContain('rel="apple-touch-icon" href="/apple-touch-icon.png"')
    expect(snippet).toContain('<meta name="theme-color" content="#ffffff">')
  })

  it('normalises options and rejects bad ones', () => {
    expect(resolveFaviconOptions({ name: '  ', basePath: '//' })).toMatchObject({
      name: 'My site',
      shortName: 'My site',
      basePath: '/',
    })
    expect(() => resolveFaviconOptions({ themeColor: 'red' })).toThrow(/#ffffff/)
    expect(() => resolveFaviconOptions({ padding: 0.9 })).toThrow(/0% and 40%/)
  })
})
