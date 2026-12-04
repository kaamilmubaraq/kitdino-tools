import {
  checkLanguages,
  cleanOcrText,
  confidenceLevel,
  countWords,
  DEFAULT_LANGUAGES,
  describeStatus,
  languageForTag,
  languageMegabytes,
  MAX_LANGUAGES,
  OCR_LANGUAGES,
  planOcrSize,
  textFileName,
} from './index'

describe('language list', () => {
  it('covers the required languages exactly once', () => {
    const ids = OCR_LANGUAGES.map((language) => language.id)
    for (const id of [
      'eng',
      'spa',
      'por',
      'fra',
      'deu',
      'ita',
      'pol',
      'tur',
      'rus',
      'ara',
      'jpn',
      'kor',
      'chi_sim',
      'chi_tra',
      'ind',
      'vie',
      'tha',
    ]) {
      expect(ids, id).toContain(id)
    }
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('accepts a choice, removes repeats and keeps the order', () => {
    expect(checkLanguages(['spa', 'eng', 'spa'])).toEqual(['spa', 'eng'])
    expect(checkLanguages(DEFAULT_LANGUAGES)).toEqual(['eng'])
  })

  it('rejects an empty, unknown or too long choice', () => {
    expect(() => checkLanguages([])).toThrow(/at least one/)
    expect(() => checkLanguages(['eng', 'xx'])).toThrow(/"xx"/)
    expect(() => checkLanguages(['eng', 'spa', 'fra', 'deu', 'ita'])).toThrow(
      new RegExp(`${MAX_LANGUAGES} languages`),
    )
  })

  it('maps browser languages to data files', () => {
    expect(languageForTag('pt-BR')).toBe('por')
    expect(languageForTag('en-US')).toBe('eng')
    expect(languageForTag('zh-CN')).toBe('chi_sim')
    expect(languageForTag('zh-TW')).toBe('chi_tra')
    expect(languageForTag('zh-Hant-HK')).toBe('chi_tra')
    expect(languageForTag('xx')).toBeUndefined()
  })

  it('adds up download sizes', () => {
    expect(languageMegabytes(['eng', 'spa'])).toBe(5.1)
    expect(languageMegabytes([])).toBe(0)
  })
})

describe('planOcrSize', () => {
  it('enlarges small pictures, keeps normal ones and shrinks huge ones', () => {
    expect(planOcrSize({ width: 400, height: 300 })).toEqual({ width: 800, height: 600 })
    expect(planOcrSize({ width: 2000, height: 1500 })).toEqual({ width: 2000, height: 1500 })
    expect(planOcrSize({ width: 7000, height: 3500 })).toEqual({ width: 3500, height: 1750 })
  })
})

describe('text', () => {
  it('tidies spaces and blank lines', () => {
    expect(cleanOcrText('Hello  \r\nworld \n\n\n\nBye\n')).toBe('Hello\nworld\n\nBye')
    expect(cleanOcrText('   ')).toBe('')
  })

  it('removes the spaces tesseract puts between CJK characters but not between words', () => {
    expect(cleanOcrText('你 好 世 界')).toBe('你好世界')
    expect(cleanOcrText('これ は ペン です')).toBe('これはペンです')
    expect(cleanOcrText('안 녕 하세요 hello world')).toBe('안녕하세요 hello world')
    expect(cleanOcrText('Tokyo 東 京 2026')).toBe('Tokyo 東京 2026')
  })

  it('counts words and CJK characters', () => {
    expect(countWords('one two  three\nfour')).toBe(4)
    expect(countWords('')).toBe(0)
    expect(countWords('你好 world')).toBe(3)
  })

  it('grades confidence and names files', () => {
    expect(confidenceLevel(92)).toBe('high')
    expect(confidenceLevel(70)).toBe('fair')
    expect(confidenceLevel(30)).toBe('low')
    expect(textFileName('scan 3.PNG')).toBe('scan 3.txt')
    expect(textFileName(String.raw`C:\scans\note`)).toBe('note.txt')
    expect(textFileName('')).toBe('text.txt')
  })

  it('describes the reader status in plain words', () => {
    expect(describeStatus('loading language traineddata')).toBe('Downloading language data')
    expect(describeStatus('recognizing text')).toBe('Reading the text')
    expect(describeStatus('something else')).toBe('Working')
  })
})
