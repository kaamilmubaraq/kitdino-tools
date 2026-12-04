/**
 * Pure rules for editing the words of a PDF: which text pieces belong to one line, whether a new text fits the
 * font that is already in the file, and which built-in font stands in when it does not.
 */

/** One piece of text the PDF draws in a single go (a "text object"). */
export interface TextRun {
  /** Position of the object on its page's list. Only valid for the file it was read from. */
  index: number
  text: string
  /** Where it sits on the page as shown, in points from the top left. */
  x: number
  y: number
  width: number
  height: number
  /** The size the PDF sets for the font, before any scaling by the page's matrix. */
  fontSize: number
  fontName: string
  /** PDF font flags: bit 1 fixed pitch, bit 2 serif, bit 7 italic, bit 19 bold. */
  fontFlags: number
  /** The font file is inside the PDF. Such fonts often hold only the letters the page uses. */
  embedded: boolean
  /** `#rrggbb` */
  color: string
}

/** Runs that read as one line, and the text of the whole line. */
export interface TextLine {
  /** The runs left to right. Editing the line puts the new text into the first and drops the rest. */
  runs: TextRun[]
  text: string
  x: number
  y: number
  width: number
  height: number
}

const overlap = (aStart: number, aEnd: number, bStart: number, bEnd: number) =>
  Math.max(0, Math.min(aEnd, bEnd) - Math.max(aStart, bStart))

/** Whether `next` continues the line that `last` ends: same font and size, same height, close enough to the right. */
function continues(last: TextRun, next: TextRun): boolean {
  if (last.fontName !== next.fontName || Math.abs(last.fontSize - next.fontSize) > 0.5) return false
  const shared = overlap(last.y, last.y + last.height, next.y, next.y + next.height)
  if (shared < 0.6 * Math.min(last.height, next.height)) return false
  const gap = next.x - (last.x + last.width)
  const em = Math.max(last.height, next.height)
  return gap >= -0.5 * em && gap <= 1.5 * em
}

const needsSpace = (last: TextRun, next: TextRun) => {
  const gap = next.x - (last.x + last.width)
  return gap > 0.2 * Math.max(last.height, next.height) && !/\s$/.test(last.text) && !/^\s/.test(next.text)
}

/** Joins the runs of a page into lines, top to bottom. Empty and blank runs are left out. */
export function groupLines(runs: readonly TextRun[]): TextLine[] {
  const sorted = runs
    .filter((run) => run.text.trim() !== '')
    .sort((a, b) => a.y + a.height / 2 - (b.y + b.height / 2) || a.x - b.x)
  const lines: TextRun[][] = []
  for (const run of sorted) {
    // Look at the lines that were started most recently; a run joins the first one it continues.
    const line = lines.findLast((candidate) => continues(candidate.at(-1)!, run))
    if (line) line.push(run)
    else lines.push([run])
  }
  return lines
    .map((group) => {
      const ordered = group.toSorted((a, b) => a.x - b.x)
      const left = Math.min(...ordered.map((run) => run.x))
      const top = Math.min(...ordered.map((run) => run.y))
      const right = Math.max(...ordered.map((run) => run.x + run.width))
      const bottom = Math.max(...ordered.map((run) => run.y + run.height))
      const text = ordered.reduce(
        (joined, run, at) => joined + (at > 0 && needsSpace(ordered[at - 1]!, run) ? ' ' : '') + run.text,
        '',
      )
      return { runs: ordered, text, x: left, y: top, width: right - left, height: bottom - top }
    })
    .sort((a, b) => a.y - b.y || a.x - b.x)
}

/** Letters a built-in PDF font can draw with the Windows Latin encoding (Latin-1 plus the usual punctuation). */
const WIN_ANSI_EXTRA = '€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ'

/** The characters of `text` that no built-in PDF font can draw, without repeats. */
export function unsupportedCharacters(text: string): string[] {
  const missing = new Set<string>()
  for (const char of text) {
    const code = char.codePointAt(0)!
    const ok =
      code === 0x09 ||
      (code >= 0x20 && code <= 0x7e) ||
      (code >= 0xa0 && code <= 0xff) ||
      WIN_ANSI_EXTRA.includes(char)
    if (!ok) missing.add(char)
  }
  return [...missing]
}

export type EditStrategy =
  /** Change the text inside the existing text object: font, size and place stay exactly as they were. */
  | 'in-place'
  /** Draw the new text with a built-in font and delete the old object. Used when the file's font lacks letters. */
  | 'standard-font'

/**
 * Decides how to write `next` over `original`. A font that is not inside the file is looked up by the viewer, so any
 * letter works. A font that is inside the file usually holds only the letters the page uses, so a new letter could
 * show as an empty box: then a built-in font is used instead.
 */
export function chooseStrategy(original: string, next: string, embedded: boolean): EditStrategy {
  if (!embedded) return 'in-place'
  const known = new Set(original)
  return [...next].every((char) => known.has(char) || /\s/.test(char)) ? 'in-place' : 'standard-font'
}

const FIXED_PITCH = 1 << 0
const SERIF = 1 << 1
const ITALIC = 1 << 6
const FORCE_BOLD = 1 << 18

/** Name of the built-in PDF font that looks most like a font with these flags and this name. */
export function standardFontFor(fontName: string, flags: number): string {
  const name = fontName.toLowerCase()
  const bold = (flags & FORCE_BOLD) !== 0 || /bold|black|heavy|semibold/.test(name)
  const italic = (flags & ITALIC) !== 0 || /italic|oblique/.test(name)
  if ((flags & FIXED_PITCH) !== 0 || /courier|mono|consolas/.test(name)) {
    return `Courier${bold || italic ? '-' : ''}${bold ? 'Bold' : ''}${italic ? 'Oblique' : ''}`
  }
  if ((flags & SERIF) !== 0 || /times|serif|georgia|garamond|palatino|cambria/.test(name)) {
    if (bold && italic) return 'Times-BoldItalic'
    return bold ? 'Times-Bold' : italic ? 'Times-Italic' : 'Times-Roman'
  }
  return `Helvetica${bold || italic ? '-' : ''}${bold ? 'Bold' : ''}${italic ? 'Oblique' : ''}`
}

/** `#rrggbb` from 0-255 channels. */
export const hexColor = (red: number, green: number, blue: number) =>
  `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
