import type { ProjectFile, TexEngine } from './types'

export interface Template {
  id: string
  name: string
  engine: TexEngine
  main: string
  files: ProjectFile[]
  /** Font files the template needs. They are fetched when the project is made (all are under the SIL OFL). */
  fonts?: { path: string; url: string }[]
}

const FONT_HOST = 'https://cdn.jsdelivr.net/gh/google/fonts@main/ofl'

const tex = (path: string, content: string): ProjectFile => ({ path, content })

const article = `\\documentclass[11pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{lmodern}
\\usepackage{amsmath, amssymb}
\\usepackage{graphicx}
\\usepackage[margin=2.5cm]{geometry}
\\usepackage{hyperref}

\\title{A short article}
\\author{Your Name}
\\date{\\today}

\\begin{document}
\\maketitle

\\begin{abstract}
A few lines that say what this document is about.
\\end{abstract}

\\tableofcontents

\\section{Introduction}
\\label{sec:intro}
LaTeX turns plain text and commands into a finished document. Section~\\ref{sec:method} shows an equation.

\\section{Method}
\\label{sec:method}
The quadratic formula is
\\begin{equation}
  x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}.
\\end{equation}

\\begin{itemize}
  \\item Lists are easy.
  \\item So are \\textbf{bold} and \\emph{emphasis}.
\\end{itemize}

\\end{document}
`

const report = `\\documentclass[11pt]{report}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{lmodern}
\\usepackage{amsmath}
\\usepackage[margin=2.5cm]{geometry}
\\usepackage{hyperref}

\\title{Project report}
\\author{Your Name}
\\date{\\today}

\\begin{document}
\\maketitle
\\tableofcontents

\\chapter{Introduction}
Say what the report is about and why it matters.

\\chapter{Results}
\\section{First result}
Write your findings here.

\\chapter{Conclusion}
Wrap up in a few sentences.

\\end{document}
`

const cv = `\\documentclass[11pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{lmodern}
\\usepackage[margin=2cm]{geometry}
\\usepackage{color}
\\usepackage{hyperref}
\\pagestyle{empty}
\\definecolor{accent}{rgb}{0.16,0.44,0.31}
\\newcommand{\\role}[3]{\\noindent\\textbf{#1}\\hfill #3\\\\ \\textit{#2}\\par\\vspace{2pt}}
\\newcommand{\\heading}[1]{\\vspace{10pt}{\\large\\color{accent}\\textbf{\\MakeUppercase{#1}}}\\par\\vspace{-6pt}\\noindent\\rule{\\linewidth}{0.4pt}\\par\\vspace{4pt}}

\\begin{document}
{\\LARGE\\textbf{Your Name}}\\par
\\href{mailto:you@example.com}{you@example.com} \\quad +00 000 000 000 \\quad City, Country

\\heading{Experience}
\\role{Job title}{Company}{2022 -- now}
\\begin{itemize}
  \\item What you did, with a number that shows it mattered.
  \\item Another result.
\\end{itemize}

\\heading{Education}
\\role{Degree}{University}{2018 -- 2022}

\\heading{Skills}
Python, LaTeX, public speaking.
\\end{document}
`

const beamer = `\\documentclass{beamer}
\\usetheme{Madrid}
\\usepackage[utf8]{inputenc}

\\title{A short talk}
\\author{Your Name}
\\date{\\today}

\\begin{document}
\\begin{frame}
  \\titlepage
\\end{frame}

\\begin{frame}{Outline}
  \\tableofcontents
\\end{frame}

\\section{Idea}
\\begin{frame}{The main idea}
  \\begin{itemize}
    \\item<1-> One point per line.
    \\item<2-> Shown step by step.
    \\item<3-> $E = mc^2$
  \\end{itemize}
\\end{frame}

\\end{document}
`

const letter = `\\documentclass[11pt]{letter}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{lmodern}
\\usepackage[margin=2.5cm]{geometry}
\\signature{Your Name}
\\address{Your Street 1 \\\\ 00000 City}

\\begin{document}
\\begin{letter}{Recipient Name \\\\ Their Street 2 \\\\ 11111 Town}
\\opening{Dear Sir or Madam,}

Write the body of the letter here. Keep the paragraphs short and say what you need in the first lines.

\\closing{Yours faithfully,}
\\end{letter}
\\end{document}
`

const bibliography = `\\documentclass{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{lmodern}
\\usepackage[numbers]{natbib}

\\begin{document}
Knuth wrote the classic book on typesetting~\\cite{knuth1984}.

\\bibliographystyle{plain}
\\bibliography{references}
\\end{document}
`

const referencesBib = `@book{knuth1984,
  author    = {Donald E. Knuth},
  title     = {The {\\TeX}book},
  publisher = {Addison-Wesley},
  year      = {1984}
}
`

const spanish = `\\documentclass[11pt]{article}
\\usepackage{fontspec}
\\usepackage{polyglossia}
\\setmainlanguage{spanish}
\\usepackage[margin=2.5cm]{geometry}

\\title{Un documento en español}
\\author{Tu nombre}
\\date{\\today}

\\begin{document}
\\maketitle

\\section{Introducción}
LaTeX escribe correctamente acentos, la ñ y los signos ¿? ¡!. Las fechas y los títulos de sección también cambian de idioma.

\\end{document}
`

const japanese = `\\documentclass[11pt]{article}
\\usepackage{fontspec}
\\usepackage[margin=2.5cm]{geometry}
\\setmainfont[Path=./, Extension=.ttf, UprightFont=*-Regular]{ZenKakuGothicNew}
\\XeTeXlinebreaklocale "ja"
\\XeTeXlinebreakskip=0pt plus 1pt

\\title{日本語の文書}
\\author{あなたの名前}
\\date{}

\\begin{document}
\\maketitle

\\section{はじめに}
これは XeLaTeX で作った日本語の文書です。フォントは OFL ライセンスの Zen Kaku Gothic New で、プロジェクトに入っています。
\\end{document}
`

const arabic = `\\documentclass[11pt]{article}
\\usepackage{fontspec}
\\usepackage[margin=2.5cm]{geometry}
\\setmainfont[Path=./, Extension=.ttf, Script=Arabic]{Amiri-Regular}
% Right-to-left text without the bidi package (not included): XeTeX's own mirroring.
\\TeXXeTstate=1

\\begin{document}
\\beginR
{\\Large مستند باللغة العربية}

هذا مستند عربي كُتب بواسطة XeLaTeX. الخط هو أميري، وهو مفتوح المصدر ومضاف إلى المشروع.
\\endR
\\end{document}
`

export const TEMPLATES: readonly Template[] = [
  { id: 'article', name: 'Article', engine: 'pdflatex', main: 'main.tex', files: [tex('main.tex', article)] },
  { id: 'report', name: 'Report', engine: 'pdflatex', main: 'main.tex', files: [tex('main.tex', report)] },
  { id: 'cv', name: 'CV', engine: 'pdflatex', main: 'main.tex', files: [tex('main.tex', cv)] },
  {
    id: 'beamer',
    name: 'Slides (beamer)',
    engine: 'pdflatex',
    main: 'main.tex',
    files: [tex('main.tex', beamer)],
  },
  { id: 'letter', name: 'Letter', engine: 'pdflatex', main: 'main.tex', files: [tex('main.tex', letter)] },
  {
    id: 'bibliography',
    name: 'Article with BibTeX bibliography',
    engine: 'pdflatex',
    main: 'main.tex',
    files: [tex('main.tex', bibliography), tex('references.bib', referencesBib)],
  },
  { id: 'spanish', name: 'Spanish', engine: 'xelatex', main: 'main.tex', files: [tex('main.tex', spanish)] },
  {
    id: 'japanese',
    name: 'Japanese',
    engine: 'xelatex',
    main: 'main.tex',
    files: [tex('main.tex', japanese)],
    fonts: [
      {
        path: 'ZenKakuGothicNew-Regular.ttf',
        url: `${FONT_HOST}/zenkakugothicnew/ZenKakuGothicNew-Regular.ttf`,
      },
    ],
  },
  {
    id: 'arabic',
    name: 'Arabic',
    engine: 'xelatex',
    main: 'main.tex',
    files: [tex('main.tex', arabic)],
    fonts: [{ path: 'Amiri-Regular.ttf', url: `${FONT_HOST}/amiri/Amiri-Regular.ttf` }],
  },
]
