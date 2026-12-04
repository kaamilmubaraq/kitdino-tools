import { describe, expect, it } from 'vitest'
import { makeTextPdf } from '../testing/fixtures'
import {
  ageOf,
  blankPageSize,
  checkInsertablePdf,
  editedFileName,
  isOfferable,
  makeRecoveryEntry,
  RECOVERY_MAX_AGE_MS,
} from './index'

describe('blankPageSize', () => {
  it('gives a named sheet, portrait or landscape', () => {
    expect(blankPageSize('letter', 'portrait')).toEqual({ width: 612, height: 792 })
    expect(blankPageSize('a4', 'landscape')).toEqual({ width: 842, height: 595 })
  })
  it('copies the neighbouring page when asked for the same size', () => {
    expect(blankPageSize('same', 'portrait', { width: 300, height: 200 })).toEqual({
      width: 300,
      height: 200,
    })
  })
  it('falls back to A4 when there is no page to copy', () => {
    expect(blankPageSize('same', 'portrait')).toEqual({ width: 595, height: 842 })
  })
})

describe('editedFileName', () => {
  it('adds -edited and keeps one pdf extension', () => {
    expect(editedFileName('essay.pdf')).toBe('essay-edited.pdf')
    expect(editedFileName('Essay.PDF')).toBe('Essay-edited.pdf')
  })
  it('does not stack the suffix', () => {
    expect(editedFileName('essay-edited.pdf')).toBe('essay-edited.pdf')
  })
  it('names an empty file', () => {
    expect(editedFileName('.pdf')).toBe('document-edited.pdf')
  })
})

describe('checkInsertablePdf', () => {
  it('counts the pages of a normal PDF', async () => {
    expect(await checkInsertablePdf(await makeTextPdf(['a', 'b']))).toEqual({ pageCount: 2 })
  })
  it('turns away something that is not a PDF', async () => {
    await expect(checkInsertablePdf(new TextEncoder().encode('hello'))).rejects.toThrow()
  })
})

describe('recovery copies', () => {
  const now = Date.UTC(2026, 11, 4)
  const entry = makeRecoveryEntry('a.pdf', Uint8Array.of(37, 80), now)

  it('offers a fresh copy and drops an old one', () => {
    expect(isOfferable(entry, now + 1000)).toBe(true)
    expect(isOfferable(entry, now + RECOVERY_MAX_AGE_MS + 1)).toBe(false)
  })
  it('does not trust anything it did not write', () => {
    expect(isOfferable(undefined)).toBe(false)
    expect(isOfferable({ name: 'a', bytes: new Uint8Array(), savedAt: now }, now)).toBe(false)
    expect(isOfferable({ name: 1, bytes: Uint8Array.of(1), savedAt: now }, now)).toBe(false)
    expect(isOfferable({ ...entry, savedAt: now + 5000 }, now)).toBe(false)
  })
  it('says how long ago in the largest unit', () => {
    expect(ageOf(now, now + 10_000)).toEqual({ unit: 'minute', count: 1 })
    expect(ageOf(now, now + 5 * 3_600_000)).toEqual({ unit: 'hour', count: 5 })
    expect(ageOf(now, now + 3 * 86_400_000)).toEqual({ unit: 'day', count: 3 })
  })
})
