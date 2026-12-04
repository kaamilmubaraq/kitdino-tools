/**
 * The 17 site languages. English is the source and the default (no URL prefix).
 * Keep this list in step with `apps/web/src/i18n/locales.ts`; `scripts/i18n-check.mjs` fails when they differ.
 */
export const LOCALES = [
  'en',
  'es',
  'pt',
  'fr',
  'de',
  'it',
  'pl',
  'tr',
  'ru',
  'ar',
  'ja',
  'ko',
  'zh',
  'zh-tw',
  'id',
  'vi',
  'th',
] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export const isLocale = (value: string | undefined): value is Locale =>
  value !== undefined && (LOCALES as readonly string[]).includes(value)
