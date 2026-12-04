/**
 * favicon: the file list, web manifest and HTML snippet for a complete favicon set.
 *
 * One picture in, a ZIP out with: `favicon.ico` (16, 32, 48), PNGs at 16, 32, 180 (Apple touch icon),
 * 192 and 512 (Android / PWA), `site.webmanifest`, and the `<head>` lines that link them.
 * The pure parts are here; `web.ts` draws the pictures.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import { parseHexColor } from '../shared/formats'

export interface FaviconPng {
  name: string
  size: number
  /** Where it is used, in plain words. */
  purpose: string
  /** The Apple touch icon cannot be transparent: iOS paints transparency black. */
  opaque?: boolean
}

export const FAVICON_PNGS: readonly FaviconPng[] = [
  { name: 'favicon-16x16.png', size: 16, purpose: 'Browser tab' },
  { name: 'favicon-32x32.png', size: 32, purpose: 'Browser tab on sharp screens, taskbar' },
  { name: 'apple-touch-icon.png', size: 180, purpose: 'iPhone and iPad home screen', opaque: true },
  { name: 'android-chrome-192x192.png', size: 192, purpose: 'Android home screen' },
  { name: 'android-chrome-512x512.png', size: 512, purpose: 'Android splash screen and app stores' },
]

/** Sizes packed inside `favicon.ico`. */
export const FAVICON_ICO_SIZES: readonly number[] = [16, 32, 48]

export interface FaviconOptions extends RunOptions {
  /** App or site name for the manifest. Default `My site`. */
  name?: string
  /** Short name under a home screen icon. Defaults to `name`. */
  shortName?: string
  /** Browser toolbar colour, `#rrggbb`. Default white. */
  themeColor?: string
  /** Splash screen and Apple icon background, `#rrggbb`. Default white. */
  backgroundColor?: string
  /** `contain` shows the whole picture, `cover` crops it square. Default `contain`. */
  fit?: 'contain' | 'cover'
  /** Empty border, 0 to 0.4 of the icon size. Default 0.06. */
  padding?: number
  /** Where you will upload the files, such as `/` or `/icons/`. Default `/`. */
  basePath?: string
}

export interface ResolvedFaviconOptions {
  name: string
  shortName: string
  themeColor: string
  backgroundColor: string
  fit: 'contain' | 'cover'
  padding: number
  basePath: string
}

export const resolveFaviconOptions = (options: FaviconOptions = {}): ResolvedFaviconOptions => {
  const themeColor = options.themeColor ?? '#ffffff'
  const backgroundColor = options.backgroundColor ?? '#ffffff'
  for (const color of [themeColor, backgroundColor]) {
    if (!parseHexColor(color)) throw new ToolError('Colours must look like #ffffff.', 'favicon-color')
  }
  const padding = options.padding ?? 0.06
  if (!(padding >= 0 && padding <= 0.4)) {
    throw new ToolError('The border must be between 0% and 40% of the icon.', 'favicon-padding')
  }
  const name = (options.name ?? 'My site').trim() || 'My site'
  const base = (options.basePath ?? '/').trim()
  return {
    name,
    shortName: (options.shortName ?? name).trim() || name,
    themeColor,
    backgroundColor,
    fit: options.fit ?? 'contain',
    padding,
    basePath: `/${base.replace(/^\/+|\/+$/g, '')}${base.replace(/^\/+|\/+$/g, '') ? '/' : ''}`,
  }
}

/** The contents of `site.webmanifest`. */
export const buildManifest = (options: FaviconOptions = {}): string => {
  const settings = resolveFaviconOptions(options)
  const icon = (file: string, size: number) => ({
    src: `${settings.basePath}${file}`,
    sizes: `${size}x${size}`,
    type: 'image/png',
  })
  return `${JSON.stringify(
    {
      name: settings.name,
      short_name: settings.shortName,
      icons: [icon('android-chrome-192x192.png', 192), icon('android-chrome-512x512.png', 512)],
      theme_color: settings.themeColor,
      background_color: settings.backgroundColor,
      display: 'standalone',
    },
    null,
    2,
  )}\n`
}

/** The lines to paste inside `<head>`. */
export const buildHeadSnippet = (options: FaviconOptions = {}): string => {
  const { basePath, themeColor } = resolveFaviconOptions(options)
  return [
    `<link rel="icon" href="${basePath}favicon.ico" sizes="48x48">`,
    `<link rel="icon" type="image/png" sizes="32x32" href="${basePath}favicon-32x32.png">`,
    `<link rel="icon" type="image/png" sizes="16x16" href="${basePath}favicon-16x16.png">`,
    `<link rel="apple-touch-icon" href="${basePath}apple-touch-icon.png">`,
    `<link rel="manifest" href="${basePath}site.webmanifest">`,
    `<meta name="theme-color" content="${themeColor}">`,
  ].join('\n')
}

export interface FaviconFile {
  name: string
  blob: Blob
  purpose: string
}

export interface FaviconSet {
  /** Every file in the set, ready to preview or download one by one. */
  files: FaviconFile[]
  /** All files in one ZIP. */
  zip: Blob
  /** `<head>` lines linking the icons. */
  headSnippet: string
  /** Messages worth showing, such as a picture that is too small. */
  warnings: string[]
}
