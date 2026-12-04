/**
 * Text diff: compare two texts by character, word, line or sentence.
 * Built on jsdiff (BSD-3-Clause). The library is loaded on first use.
 */

export type DiffGranularity = 'chars' | 'words' | 'lines' | 'sentences'

export interface DiffOptions {
  /** What counts as one unit of change. Default `lines`. */
  by?: DiffGranularity
  /** Not available when comparing by sentences. */
  ignoreCase?: boolean
  /** Ignore spaces at the start and end of lines (line mode). */
  ignoreWhitespace?: boolean
}

export interface DiffPart {
  type: 'added' | 'removed' | 'same'
  value: string
  /** How many units (characters, words, lines or sentences) this part holds. */
  count: number
}

export interface DiffResult {
  parts: DiffPart[]
  added: number
  removed: number
  /** True when the two texts are the same under the chosen options. */
  identical: boolean
}

/** Compares two texts and returns the parts in order, plus how many units were added and removed. */
export const diffText = async (
  before: string,
  after: string,
  options: DiffOptions = {},
): Promise<DiffResult> => {
  const { by = 'lines', ignoreCase = false, ignoreWhitespace = false } = options
  const { diffChars, diffWords, diffLines, diffSentences } = await import('diff')
  const settings = { ignoreCase }
  const changes =
    by === 'chars'
      ? diffChars(before, after, settings)
      : by === 'words'
        ? diffWords(before, after, settings)
        : by === 'sentences'
          ? diffSentences(before, after)
          : diffLines(before, after, { ...settings, ignoreWhitespace })

  const parts: DiffPart[] = changes.map((change) => ({
    type: change.added ? 'added' : change.removed ? 'removed' : 'same',
    value: change.value,
    count: change.count ?? 0,
  }))
  const total = (type: DiffPart['type']) =>
    parts.filter((part) => part.type === type).reduce((sum, p) => sum + p.count, 0)
  return {
    parts,
    added: total('added'),
    removed: total('removed'),
    identical: parts.every((part) => part.type === 'same'),
  }
}

/** One row of a side-by-side view. `null` means that side has no line here. */
export interface SideBySideRow {
  left: { text: string; changed: boolean } | null
  right: { text: string; changed: boolean } | null
}

const toLines = (value: string): string[] => {
  const lines = value.split('\n')
  if (lines[lines.length - 1] === '') lines.pop()
  return lines
}

/** Turns a line diff into rows for two columns. A removed block and the added block after it share rows. */
export const toSideBySide = (parts: readonly DiffPart[]): SideBySideRow[] => {
  const rows: SideBySideRow[] = []
  let index = 0
  while (index < parts.length) {
    const part = parts[index]!
    if (part.type === 'same') {
      for (const text of toLines(part.value))
        rows.push({ left: { text, changed: false }, right: { text, changed: false } })
      index++
      continue
    }
    const next = parts[index + 1]
    const pairedAdd = part.type === 'removed' && next?.type === 'added' ? next : undefined
    const removedLines = part.type === 'removed' ? toLines(part.value) : []
    const addedLines = part.type === 'added' ? toLines(part.value) : pairedAdd ? toLines(pairedAdd.value) : []
    const height = Math.max(removedLines.length, addedLines.length)
    for (let row = 0; row < height; row++) {
      const left = removedLines[row]
      const right = addedLines[row]
      rows.push({
        left: left === undefined ? null : { text: left, changed: true },
        right: right === undefined ? null : { text: right, changed: true },
      })
    }
    index += pairedAdd ? 2 : 1
  }
  return rows
}

/** A unified diff patch (the format `git diff` prints) for two texts. */
export const createUnifiedDiff = async (
  before: string,
  after: string,
  names: { before?: string; after?: string } = {},
): Promise<string> => {
  const { createTwoFilesPatch } = await import('diff')
  return createTwoFilesPatch(names.before ?? 'original', names.after ?? 'modified', before, after)
}
