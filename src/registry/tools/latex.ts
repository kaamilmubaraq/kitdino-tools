import type { Status, Tier, Tool } from '../types'

/** One LaTeX page. */
const page = (
  slug: string,
  engine: string,
  name: string,
  summary: string,
  keywords: readonly string[],
  tier: Tier,
  status: Status = 'live',
): Tool => ({ slug, category: 'latex', engine, name, summary, keywords, tier, status })

export const latexTools: readonly Tool[] = [
  page(
    'latex-editor',
    'latex-editor',
    'LaTeX Editor',
    'Write LaTeX and compile real PDFs in your browser, with no upload.',
    [
      'latex online',
      'overleaf alternative',
      'compile latex',
      'xelatex',
      'pdflatex',
      'lualatex',
      'tex editor',
      'beamer',
      'bibtex',
    ],
    'P0',
  ),
  page(
    'latex-equation-editor',
    'latex',
    'LaTeX and Equation Editor',
    'Write equations with a live preview and export PNG or SVG.',
    ['katex', 'math equation', 'latex preview'],
    'P1',
    'soon',
  ),
]
