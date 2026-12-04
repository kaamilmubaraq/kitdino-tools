# latex-editor

An Overleaf-style LaTeX editor engine: project files and zip import/export, TeX log reading, SyncTeX, templates,
and a compiler that runs real TeX in the browser (`web.ts` on the page, `worker.ts` in a Web Worker).

## How it compiles

BusyTeX is TeX Live compiled to WebAssembly (pdfTeX, XeTeX, LuaHBTeX, bibtex8, makeindex, xdvipdfmx, biber).
`worker.ts` starts BusyTeX's own `busytex_pipeline.js` and drives it. Passes (bibtex/biber, makeindex, up to three
re-runs for references) are run by that pipeline.

Nothing of the engine is in this package or in the website build. The worker downloads these at run time from
`ENGINE_BASE_URL` (see `assets.ts`) and the browser keeps them (Cache API for the program, IndexedDB for the TeX
file sets, written by the loader scripts):

| What                     | Size                   | When                                                             |
| ------------------------ | ---------------------- | ---------------------------------------------------------------- |
| `busytex.wasm` + loaders | 32.6 MB (12.7 MB sent) | first compile                                                    |
| `texlive-basic` file set | 92.8 MB                | first compile                                                    |
| `texlive-recommended`    | 201 MB                 | when a project needs beamer, biblatex, fontspec, polyglossia ... |
| `texlive-extra`          | 342 MB                 | when a project needs pgfplots, tcolorbox, many fonts ...         |
| biber (WebAssembly)      | 31.6 MB                | first project that uses biblatex with biber                      |

Which set a project needs is decided by reading its `\usepackage` / `\documentclass` lines against the file lists
inside each set's loader script. A file that only turns up missing during a run loads the set that has it and
runs again.

## Licences

- This package's own code: PolyForm Noncommercial (it binds other people, not us).
- `fflate` (MIT) for zip, `comlink` (Apache-2.0) for the worker.
- The engine files are downloaded, unmodified and separate, never bundled:
  - BusyTeX WebAssembly build "TeXlyre-BusyTeX": AGPL-3.0 (derived from BusyTeX, MIT). The owner approved GPL/AGPL
    TeX binaries as separate lazily downloaded files. The npm wrapper `texlyre-busytex` is also AGPL-3.0, so it is
    NOT a dependency: `worker.ts` is our own thin code that calls the unmodified `busytex_pipeline.js`.
  - We serve an unmodified copy of the TeXlyre-BusyTeX 1.4.1 release files from `tex.kitdino.com`. Their source is
    at <https://github.com/TeXlyre/texlyre-busytex> (and BusyTeX at <https://github.com/busytex/busytex>).
  - TeX Live itself is a collection of free licences (GPL, LPPL, MIT and others). Fonts in the file sets are
    free fonts (OFL and similar).
- Template fonts (Amiri, Zen Kaku Gothic New) are SIL OFL 1.1, fetched on demand from jsDelivr.

## Limits (honest list)

- No shell escape, so `minted` does not work: use `listings`.
- `xeCJK` is not in the TeX file sets, and no CJK or Arabic font is either. Upload a .ttf/.otf font into the project
  and load it with `fontspec` (the Japanese and Arabic templates do this).
- Stopping a run means throwing the worker away, and starting TeX again takes a few seconds.
- A run with an error leaves no PDF (`--halt-on-error`); the page keeps the last good PDF.
- Sizes in the table are the files' own sizes. The host stores the large ones gzip-encoded, so the bytes sent are
  about 30-60% smaller (first compile: about 80 MB sent).
