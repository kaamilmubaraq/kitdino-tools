/**
 * ocr: the pure parts of reading text from a picture. Language list, option checking, text clean-up and
 * file names. The recognition itself (tesseract.js) is in `web.ts`.
 *
 * Language data is `@tesseract.js-data/<code>` 4.0.0_best_int (Apache-2.0), fetched from the jsDelivr CDN only for
 * the languages a person picks, then kept by the browser.
 */

import type { Size } from '@kitdino/tools/image/shared/geometry'
import { wholePixels } from '@kitdino/tools/image/shared/geometry'
import { ToolError } from '@kitdino/tools/shared/errors'
import type { RunOptions } from '@kitdino/tools/shared/options'

export interface OcrLanguage {
  /** The tesseract code, also the data file name: `eng`, `chi_sim`. */
  id: string
  /** English name. */
  name: string
  /** Name in the language itself. */
  native: string
  /** Download size of the data in megabytes (gzip, rounded up to a tenth). */
  megabytes: number
  /** Reads right to left. */
  rtl?: boolean
  /** BCP 47 language tags (first part) that should pick this by default. */
  tags: readonly string[]
}

export const OCR_LANGUAGES: readonly OcrLanguage[] = [
  { id: 'eng', name: 'English', native: 'English', megabytes: 3, tags: ['en'] },
  { id: 'spa', name: 'Spanish', native: 'Español', megabytes: 2.1, tags: ['es'] },
  { id: 'por', name: 'Portuguese', native: 'Português', megabytes: 1.4, tags: ['pt'] },
  { id: 'fra', name: 'French', native: 'Français', megabytes: 0.7, tags: ['fr'] },
  { id: 'deu', name: 'German', native: 'Deutsch', megabytes: 1.4, tags: ['de'] },
  { id: 'ita', name: 'Italian', native: 'Italiano', megabytes: 1.7, tags: ['it'] },
  { id: 'pol', name: 'Polish', native: 'Polski', megabytes: 2.7, tags: ['pl'] },
  { id: 'tur', name: 'Turkish', native: 'Türkçe', megabytes: 2.2, tags: ['tr'] },
  { id: 'rus', name: 'Russian', native: 'Русский', megabytes: 2.7, tags: ['ru'] },
  { id: 'ara', name: 'Arabic', native: 'العربية', megabytes: 1.7, rtl: true, tags: ['ar'] },
  { id: 'jpn', name: 'Japanese', native: '日本語', megabytes: 2.1, tags: ['ja'] },
  { id: 'kor', name: 'Korean', native: '한국어', megabytes: 1.6, tags: ['ko'] },
  { id: 'chi_sim', name: 'Chinese (Simplified)', native: '简体中文', megabytes: 1.8, tags: ['zh'] },
  { id: 'chi_tra', name: 'Chinese (Traditional)', native: '繁體中文', megabytes: 1.7, tags: [] },
  { id: 'ind', name: 'Indonesian', native: 'Bahasa Indonesia', megabytes: 1.2, tags: ['id'] },
  { id: 'vie', name: 'Vietnamese', native: 'Tiếng Việt', megabytes: 1.5, tags: ['vi'] },
  { id: 'tha', name: 'Thai', native: 'ไทย', megabytes: 0.9, tags: ['th'] },
]

export const DEFAULT_LANGUAGES: readonly string[] = ['eng']

/** Most languages at once. More slows reading down and rarely helps. */
export const MAX_LANGUAGES = 4

const byId = new Map(OCR_LANGUAGES.map((language) => [language.id, language]))

export const languageById = (id: string): OcrLanguage | undefined => byId.get(id)

/** Checks a language choice: known codes, no repeats, between 1 and {@link MAX_LANGUAGES}. Keeps the order given. */
export const checkLanguages = (ids: readonly string[]): string[] => {
  const unique = [...new Set(ids)]
  if (unique.length === 0) throw new ToolError('Choose at least one language.', 'ocr-no-language')
  const unknown = unique.find((id) => !byId.has(id))
  if (unknown) throw new ToolError(`We cannot read "${unknown}" yet.`, 'ocr-unknown-language')
  if (unique.length > MAX_LANGUAGES) {
    throw new ToolError(`Choose up to ${MAX_LANGUAGES} languages at once.`, 'ocr-too-many-languages')
  }
  return unique
}

/** The language a browser setting such as `pt-BR` or `zh-TW` points to, if we can read it. */
export const languageForTag = (tag: string): string | undefined => {
  const [primary = '', ...rest] = tag.toLowerCase().split('-')
  if (primary === 'zh') {
    return rest.some((part) => ['tw', 'hk', 'mo', 'hant'].includes(part)) ? 'chi_tra' : 'chi_sim'
  }
  return OCR_LANGUAGES.find((language) => language.tags.includes(primary))?.id
}

/** Total download for a set of languages, in megabytes, rounded to a tenth. */
export const languageMegabytes = (ids: readonly string[]): number =>
  Math.round(ids.reduce((sum, id) => sum + (byId.get(id)?.megabytes ?? 0), 0) * 10) / 10

/**
 * Pictures are shown to the engine at a size where letters are about 20 px tall. Small pictures (screenshots)
 * are enlarged 2x, huge ones (photos of pages) shrunk so reading stays quick.
 */
export const OCR_SMALL_SIDE = 1000
export const OCR_MAX_SIDE = 3500
export const planOcrSize = ({ width, height }: Size): Size => {
  const longest = Math.max(width, height)
  const scale = longest < OCR_SMALL_SIDE ? 2 : Math.min(1, OCR_MAX_SIDE / longest)
  return { width: wholePixels(width * scale), height: wholePixels(height * scale) }
}

/** What tesseract reports (`recognizing text`) in words for people. */
export const describeStatus = (status: string): string => {
  if (status.includes('core')) return 'Starting the reader'
  if (status.includes('language')) return 'Downloading language data'
  if (status.includes('initializing')) return 'Getting ready'
  if (status.includes('recognizing')) return 'Reading the text'
  return 'Working'
}

// Han, kana, Hangul and full-width marks: tesseract puts a space between every character of these.
const CJK =
  '[\\u1100-\\u11ff\\u3000-\\u30ff\\u3130-\\u318f\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uff00-\\uffef]'
const CJK_GAP = new RegExp(`(?<=${CJK}) (?=${CJK})`, 'gu')

/** Tidies recognised text: no trailing spaces, no runs of blank lines, no stray spaces inside Chinese, Japanese or Korean. */
export const cleanOcrText = (text: string): string =>
  text
    .replace(/\r\n?/g, '\n')
    .replace(CJK_GAP, '')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

export type ConfidenceLevel = 'high' | 'fair' | 'low'

/** Tesseract gives 0 to 100. */
export const confidenceLevel = (confidence: number): ConfidenceLevel =>
  confidence >= 85 ? 'high' : confidence >= 65 ? 'fair' : 'low'

/** `scan 3.png` gives `scan 3.txt`. */
export const textFileName = (name: string): string =>
  `${name.replace(/^.*[\\/]/, '').replace(/\.[^.]+$/, '') || 'text'}.txt`

export interface OcrOptions extends RunOptions {
  /** Tesseract language codes. Default: English. */
  languages?: readonly string[]
}

export interface OcrResult {
  /** The text, tidied. */
  text: string
  /** 0 to 100: how sure the engine is, averaged over the page. */
  confidence: number
  words: number
}

/** Counts the words in some text. Chinese, Japanese and Korean count each character. */
export const countWords = (text: string): number => {
  const cjk = text.match(new RegExp(CJK, 'gu'))?.length ?? 0
  const rest = text.replace(new RegExp(CJK, 'gu'), ' ').split(/\s+/).filter(Boolean).length
  return cjk + rest
}
