import type { Diagnostic } from './types'

/** TeX writes its log with hard line breaks after 79 characters. Put the broken lines back together. */
export const unwrapLog = (log: string): string[] => {
  const lines = log.replace(/\r\n?/g, '\n').split('\n')
  const out: string[] = []
  for (let at = 0; at < lines.length; at++) {
    let line = lines[at] ?? ''
    while (line.length === 79 && at + 1 < lines.length) line += lines[++at] ?? ''
    out.push(line)
  }
  return out
}

const PROJECT_DIR = /^\/home\/web_user\/project_dir\//

/** Turns a path from the log into a project path, or `undefined` for TeX's own files. */
const toProjectPath = (raw: string, known: ReadonlySet<string>): string | undefined => {
  const path = raw.replace(PROJECT_DIR, '').replace(/^(\.\/)+/, '')
  if (known.has(path)) return path
  // Files read from a subfolder are logged relative to it, so also try a match on the end of the path.
  for (const candidate of known) if (candidate.endsWith(`/${path}`)) return candidate
  return undefined
}

const missingKind = (name: string): NonNullable<Diagnostic['missing']>['kind'] => {
  if (/\.sty$/i.test(name)) return 'package'
  if (/\.cls$/i.test(name)) return 'class'
  if (/\.(tfm|fd|def|cfg|otf|ttf|ttc|pfb|enc|map)$/i.test(name)) return 'font'
  return 'file'
}

const cleanName = (name: string) => name.replace(/^\.\//, '')

/**
 * Reads a TeX log and returns what went wrong, in the order it happened. `known` lists the project's paths so a
 * file name in the log can be turned into a project path.
 */
export function parseLog(log: string, known: readonly string[] = []): Diagnostic[] {
  const knownSet = new Set(known)
  const lines = unwrapLog(log)
  const out: Diagnostic[] = []
  const stack: (string | undefined)[] = []
  const currentFile = () => {
    for (let at = stack.length - 1; at >= 0; at--) if (stack[at]) return stack[at]
    return undefined
  }

  for (let at = 0; at < lines.length; at++) {
    const line = lines[at] ?? ''

    if (line.startsWith('! ')) {
      const message = line.slice(2).trim()
      let lineNumber: number | undefined
      let context = ''
      const block: string[] = []
      for (let next = at + 1; next < Math.min(lines.length, at + 14); next++) {
        const text = lines[next] ?? ''
        const numbered = /^l\.(\d+)\s?(.*)$/.exec(text)
        if (numbered) {
          lineNumber = Number(numbered[1])
          context = (numbered[2] ?? '').trim()
          break
        }
        block.push(text)
      }
      const blockText = block.join(' ')

      const missing =
        /File [`'](.+?)' not found/.exec(message) ?? /I can't find file [`'](.+?)'/.exec(message)
      const fontMissing = /The font "(.+?)" cannot be found/.exec(`${message} ${blockText}`)
      const entry: Diagnostic = { severity: 'error', message }
      if (missing?.[1]) {
        const name = cleanName(missing[1])
        const kind = missingKind(name)
        entry.missing = { kind, name }
        entry.message =
          kind === 'package' || kind === 'class'
            ? `${kind === 'package' ? 'Package' : 'Class'} \`${name.replace(/\.(sty|cls)$/, '')}\` is not available here.`
            : `File \`${name}\` was not found in the project.`
      } else if (fontMissing?.[1]) {
        entry.missing = { kind: 'font', name: fontMissing[1] }
        entry.message = `The font \`${fontMissing[1]}\` was not found. Upload its .ttf or .otf file into the project.`
      } else if (/Undefined control sequence/.test(message) && context) {
        const control = /(\\[A-Za-z@]+|\\.)\s*$/.exec(context)
        if (control?.[1]) entry.message = `Undefined control sequence ${control[1]}`
      } else if (/Emergency stop/.test(message) && /no legal \\end found/.test(blockText)) {
        entry.message = 'The document ended before \\end{document}. Add \\end{document} at the end.'
      } else if (/Fatal error occurred/.test(message)) {
        continue
      } else if (/Runaway argument|File ended while scanning/.test(message)) {
        entry.message = `${message} A brace is probably not closed.`
      }
      const file = currentFile()
      if (file) {
        const path = toProjectPath(file, knownSet)
        if (path) entry.file = path
      }
      if (lineNumber !== undefined) entry.line = lineNumber
      out.push(entry)
      continue
    }

    const warning = /^((?:LaTeX|Package|Class)(?: [\w-]+)?) Warning: (.*)$/.exec(line)
    if (warning) {
      let text = (warning[2] ?? '').trim()
      for (let next = at + 1; next < lines.length; next++) {
        const more = lines[next] ?? ''
        if (!more.trim() || more.startsWith('!')) break
        text += ` ${more.trim()}`
        if (/on input line \d+\.$/.test(text)) break
      }
      // epstopdf warns about it for every document; nothing a person can act on here.
      if (/Shell escape feature is not enabled/.test(text)) continue
      const where = /on input line (\d+)\.?$/.exec(text)
      const entry: Diagnostic = {
        severity: 'warning',
        message: text.replace(/\s*on input line \d+\.?$/, '').trim(),
      }
      if (where?.[1]) entry.line = Number(where[1])
      const file = currentFile()
      const path = file ? toProjectPath(file, knownSet) : undefined
      if (path) entry.file = path
      out.push(entry)
      continue
    }

    const badBox = /^(Overfull|Underfull) \\[hv]box .* at lines? (\d+)/.exec(line)
    if (badBox) {
      const entry: Diagnostic = {
        severity: 'info',
        message: `${badBox[1]} box: a line or page does not fit well.`,
        line: Number(badBox[2]),
      }
      const file = currentFile()
      const path = file ? toProjectPath(file, knownSet) : undefined
      if (path) entry.file = path
      out.push(entry)
      continue
    }

    const database =
      /I couldn't open database file (.+?\.bib)/.exec(line) ?? /Cannot find '(.+?\.bib)'/.exec(line)
    if (database?.[1]) {
      out.push({
        severity: 'error',
        message: `The bibliography file \`${cleanName(database[1])}\` was not found. Upload it into the project.`,
        missing: { kind: 'file', name: cleanName(database[1]) },
      })
      continue
    }
    const noEntry = /Warning--I didn't find a database entry for "(.+?)"/.exec(line)
    if (noEntry?.[1]) {
      out.push({ severity: 'warning', message: `The citation \`${noEntry[1]}\` is not in the .bib file.` })
      continue
    }

    if (line.startsWith('!') || /^l\.\d+/.test(line) || line.startsWith('<')) continue
    for (const token of line.matchAll(/\(([^\s()]*)|\)/g)) {
      if (token[0] === ')') stack.pop()
      else {
        const name = token[1] ?? ''
        stack.push(/[./]/.test(name) ? name : undefined)
      }
    }
  }
  const seen = new Set<string>()
  // TeX ends a failed run with "Emergency stop"; it only repeats the real error before it.
  const real = out.some((d) => d.severity === 'error' && !/^Emergency stop\.?$/.test(d.message))
  return out.filter((d) => {
    if (real && d.severity === 'error' && /^Emergency stop\.?$/.test(d.message)) return false
    const key = `${d.severity}|${d.file ?? ''}|${d.line ?? ''}|${d.message}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

/** Names of packages and classes the log says are missing, without duplicates. */
export const missingPackages = (diagnostics: readonly Diagnostic[]): string[] => [
  ...new Set(
    diagnostics
      .filter((d) => d.missing && (d.missing.kind === 'package' || d.missing.kind === 'class'))
      .map((d) => d.missing?.name.replace(/\.(sty|cls)$/, '') ?? ''),
  ),
]
