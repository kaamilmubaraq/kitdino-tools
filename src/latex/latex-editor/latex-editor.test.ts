import { gzipSync, strToU8, zipSync } from 'fflate'
import { describe, expect, it } from 'vitest'
import {
  countWords,
  detectMainFile,
  engineProblem,
  expandInputs,
  exportZip,
  importZip,
  missingPackages,
  normalizePath,
  overleafForm,
  parseLog,
  parseSynctex,
  pdfToSource,
  scanProject,
  sourceToPdf,
  uniquePath,
} from './index'

const file = (path: string, content: string) => ({ path, content })

describe('parseLog', () => {
  it('reads an undefined control sequence with its line and file', () => {
    const log = ['(./main.tex', '! Undefined control sequence.', 'l.7 \\foo', '           bar', ')'].join(
      '\n',
    )
    const [error] = parseLog(log, ['main.tex'])
    expect(error).toMatchObject({
      severity: 'error',
      message: 'Undefined control sequence \\foo',
      file: 'main.tex',
      line: 7,
    })
  })

  it('names a missing package and offers its name for the UI', () => {
    const log = ["! LaTeX Error: File `tikz-cd.sty' not found.", '', 'l.3 \\usepackage{tikz-cd}']
    const diagnostics = parseLog(log.join('\n'))
    expect(diagnostics[0]?.message).toBe('Package `tikz-cd` is not available here.')
    expect(missingPackages(diagnostics)).toEqual(['tikz-cd'])
  })

  it('finds a missing image and a missing bibliography file', () => {
    const log = [
      "! LaTeX Error: File `fig.png' not found.",
      'l.9 \\includegraphics{fig}',
      "I couldn't open database file refs.bib",
    ]
    const found = parseLog(log.join('\n'))
    expect(found[0]?.missing).toEqual({ kind: 'file', name: 'fig.png' })
    expect(found[1]?.message).toContain('refs.bib')
  })

  it('tells a missing \\end{document} in plain words', () => {
    const log = ['! Emergency stop.', '<*> main.tex', '', '*** (job aborted, no legal \\end found)']
    expect(parseLog(log.join('\n'))[0]?.message).toContain('\\end{document}')
  })

  it('reads warnings with their line and joins wrapped lines', () => {
    const full = `LaTeX Warning: Citation \`${'k'.repeat(40)}' on page 1 undefined on input line 12.`
    const [warning] = parseLog([full.slice(0, 79), full.slice(79)].join(String.fromCharCode(10)))
    expect(warning).toMatchObject({ severity: 'warning', line: 12 })
  })

  it('drops the shell-escape warning and a repeated "Emergency stop"', () => {
    const quiet = parseLog('Package epstopdf-sys Warning: Shell escape feature is not enabled.')
    expect(quiet).toEqual([])
    const log = [
      '! Emergency stop.',
      '<*> main.tex',
      '',
      '*** (job aborted, no legal \\end found)',
      '! Emergency stop.',
      '<*> main.tex',
    ]
    expect(parseLog(log.join(String.fromCharCode(10))).map((d) => d.message)).toHaveLength(1)
  })

  it('returns nothing for an empty or clean log', () => {
    expect(parseLog('')).toEqual([])
    expect(parseLog('This is XeTeX\nOutput written on main.pdf (1 page).')).toEqual([])
  })
})

describe('paths and zip', () => {
  it('keeps spaces and Unicode, rejects ..', () => {
    expect(normalizePath('/figures\\Café image.png')).toBe('figures/Café image.png')
    expect(() => normalizePath('../x.tex')).toThrow()
    expect(() => normalizePath('  ')).toThrow()
  })

  it('imports nested folders, drops __MACOSX and .DS_Store, and strips the one top folder', () => {
    const zip = zipSync({
      'paper/main.tex': strToU8('\\documentclass{article}'),
      'paper/chapters/intro.tex': strToU8('hi'),
      'paper/img/a.png': new Uint8Array([137, 80]),
      '__MACOSX/paper/._main.tex': new Uint8Array([0]),
      'paper/.DS_Store': new Uint8Array([0]),
    })
    const files = importZip(zip)
    expect(files.map((f) => f.path).sort()).toEqual(['chapters/intro.tex', 'img/a.png', 'main.tex'])
    expect(typeof files.find((f) => f.path === 'main.tex')?.content).toBe('string')
    expect(files.find((f) => f.path === 'img/a.png')?.content).toBeInstanceOf(Uint8Array)
  })

  it('rejects text that is not a zip and an empty zip', () => {
    expect(() => importZip(strToU8('not a zip'))).toThrow(/zip/)
    expect(() => importZip(zipSync({ '__MACOSX/x': new Uint8Array([1]) }))).toThrow(/no files/)
  })

  it('round-trips through exportZip', () => {
    const back = importZip(exportZip([file('main.tex', 'a'), file('é/b.bib', 'b')]))
    expect(back.map((f) => f.path).sort()).toEqual(['main.tex', 'é/b.bib'])
  })

  it('picks a free name', () => {
    expect(uniquePath('a.png', new Set(['a.png', 'a 2.png']))).toBe('a 3.png')
    expect(uniquePath('b.png', new Set())).toBe('b.png')
  })
})

describe('project helpers', () => {
  it('finds the main file', () => {
    expect(detectMainFile([file('intro.tex', 'x'), file('thesis.tex', '\\documentclass{book}')])).toBe(
      'thesis.tex',
    )
    expect(detectMainFile([file('a.bib', '')])).toBeUndefined()
  })

  it('scans packages, classes and the bibliography tool', () => {
    const scan = scanProject([
      file(
        'main.tex',
        '\\documentclass{article}\n\\usepackage[backend=biber]{biblatex}\n% \\usepackage{ignored}\n\\usepackage{a,b}',
      ),
    ])
    expect(scan.packages).toEqual(['biblatex', 'a', 'b'])
    expect(scan.classes).toEqual(['article'])
    expect(scan.usesBiblatex).toBe(true)
    expect(scan.biblatexBackend).toBe('biber')
  })

  it('warns about minted and about fontspec with pdfLaTeX', () => {
    expect(engineProblem(scanProject([file('m.tex', '\\usepackage{minted}')]), 'xelatex')).toMatch(/listings/)
    expect(engineProblem(scanProject([file('m.tex', '\\usepackage{fontspec}')]), 'pdflatex')).toMatch(
      /XeLaTeX/,
    )
    expect(engineProblem(scanProject([file('m.tex', '\\usepackage{fontspec}')]), 'xelatex')).toBeUndefined()
  })

  it('counts words without commands, maths or comments', () => {
    const tex =
      '\\documentclass{article}\n\\begin{document}\nHello \\textbf{big} world % no\n$x+y$ and \\cite{k}\n\\end{document}'
    expect(countWords(tex)).toBe(4)
    expect(countWords('')).toBe(0)
  })

  it('inlines \\input files for counting', () => {
    const files = [file('main.tex', 'a \\input{parts/b}'), file('parts/b.tex', 'b c')]
    expect(expandInputs(files, 'main.tex')).toBe('a b c')
    expect(expandInputs(files, 'missing.tex')).toBe('')
  })

  it('builds the Overleaf form with every file', () => {
    const form = overleafForm([file('main.tex', 'x')], 'xelatex', 'main.tex')
    expect(form.action).toBe('https://www.overleaf.com/docs')
    expect(form.fields.some(([name, value]) => name === 'snip_name[]' && value === 'main.tex')).toBe(true)
  })
})

describe('synctex', () => {
  const sample = gzipSync(
    strToU8(
      [
        'SyncTeX Version:1',
        'Input:1:./main.tex',
        'Magnification:1000',
        'Unit:1',
        'X Offset:0',
        'Y Offset:0',
        'Content:',
        '{1',
        '(1,5:4733952,7864320:26214400,655360,196608',
        '(1,6:4733952,9830400:26214400,655360,196608',
        '}1',
      ].join(String.fromCharCode(10)),
    ),
  )

  it('maps a click to a source line and a line to its page', () => {
    const data = parseSynctex(sample)
    expect(data.boxes).toHaveLength(2)
    const box = sourceToPdf(data, 'main.tex', 6)
    expect(box?.page).toBe(1)
    expect(pdfToSource(data, 1, (box?.x ?? 0) + 5, (box?.y ?? 0) + 2)).toEqual({ file: 'main.tex', line: 6 })
    expect(pdfToSource(data, 1, 1, 1)).toBeUndefined()
  })

  it('prefers the line a paragraph ended on, as TeX tags paragraphs that way', () => {
    const box = (line: number, y: number) => ({
      page: 1,
      file: 'main.tex',
      line,
      x: 0,
      y,
      width: 10,
      height: 10,
    })
    const data = { boxes: [box(4, 100), box(6, 200)] }
    expect(sourceToPdf(data, 'main.tex', 5)?.y).toBe(200)
    expect(sourceToPdf(data, 'main.tex', 9)?.y).toBe(200)
  })

  it('survives bad data', () => {
    expect(parseSynctex(new Uint8Array([1, 2, 3])).boxes).toEqual([])
    expect(sourceToPdf({ boxes: [] }, 'main.tex', 1)).toBeUndefined()
  })
})
