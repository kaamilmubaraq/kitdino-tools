/** Text cleaner: tidy spaces and line breaks, strip HTML tags, fix or remove curly quotes. */

export interface CleanOptions {
  /** Remove spaces and tabs at the start and end of every line. Default true. */
  trimLines?: boolean
  /** Turn runs of spaces and tabs into a single space. Default true. */
  collapseSpaces?: boolean
  /** Turn three or more line breaks into one blank line. Default true. */
  collapseBlankLines?: boolean
  /** Remove HTML tags and decode common entities. Default false. */
  stripHtml?: boolean
  /** `plain`: curly quotes and dashes become straight; `smart`: straight become curly. Default leaves them. */
  quotes?: 'plain' | 'smart' | 'keep'
  /** Remove zero-width and other invisible characters. Default true. */
  removeInvisible?: boolean
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

/** Removes tags and turns `&amp;` style entities back into characters. Block tags become line breaks. */
export const stripHtmlTags = (html: string): string =>
  html
    .replace(/<(?:script|style)\b[\s\S]*?<\/(?:script|style)>/giu, '')
    .replace(/<\s*br\s*\/?>|<\/(?:p|div|li|h[1-6]|tr)>/giu, '\n')
    .replace(/<[^>]*>/gu, '')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/giu, (whole, name: string) => {
      if (name.startsWith('#')) {
        const code =
          name[1]?.toLowerCase() === 'x'
            ? Number.parseInt(name.slice(2), 16)
            : Number.parseInt(name.slice(1), 10)
        return Number.isInteger(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole
      }
      return ENTITIES[name.toLowerCase()] ?? whole
    })

/** Turns curly quotes, ellipses and long dashes into plain keyboard characters. */
export const toPlainQuotes = (text: string): string =>
  text
    .replace(/[‘’‚‛]/gu, "'")
    .replace(/[“”„‟]/gu, '"')
    .replace(/…/gu, '...')
    .replace(/[–—]/gu, '-')

/** Turns straight quotes into curly ones, `...` into an ellipsis and ` -- ` into an em dash. */
export const toSmartQuotes = (text: string): string =>
  toPlainQuotes(text)
    .replace(/(^|[\s([{—-])"/gu, '$1“')
    .replace(/"/gu, '”')
    .replace(/(^|[\s([{—-])'/gu, '$1‘')
    .replace(/'/gu, '’')
    .replace(/\.\.\./gu, '…')
    .replace(/ -- /gu, ' — ')

/** Cleans text according to `options`. Safe to run twice: the result does not change. */
export const cleanText = (text: string, options: CleanOptions = {}): string => {
  const {
    trimLines = true,
    collapseSpaces = true,
    collapseBlankLines = true,
    stripHtml = false,
    quotes = 'keep',
    removeInvisible = true,
  } = options
  let result = text.replace(/\r\n?/gu, '\n')
  if (stripHtml) result = stripHtmlTags(result)
  if (removeInvisible) result = result.replace(/[​-‍⁠﻿­]/gu, '')
  result = result.replace(/ /gu, ' ')
  if (quotes === 'plain') result = toPlainQuotes(result)
  if (quotes === 'smart') result = toSmartQuotes(result)
  if (collapseSpaces) result = result.replace(/[ \t]{2,}/gu, ' ')
  if (trimLines) result = result.replace(/^[ \t]+|[ \t]+$/gmu, '')
  if (collapseBlankLines) result = result.replace(/\n{3,}/gu, '\n\n')
  return result.trim()
}
