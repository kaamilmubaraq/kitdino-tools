# pdf-text-edit

Change the words that are already in a PDF, inside the file. Used by the PDF Editor ("Edit existing text").

## How it works

- PDFium (the PDF engine of Chrome) is loaded as WebAssembly in a worker (`worker.ts`). Its page-object API lists the
  text objects of a page, with their place, size, font and colour (`pdfium.ts`).
- `groupLines` (`text.ts`) joins text objects that sit on one baseline into a line the person can click.
- To change a line, the new words go into the first text object of the line and the other pieces are removed, then
  the page content is regenerated and the file saved. The old words are gone from the file: a text extractor (pdf.js,
  `pdftotext`) no longer finds them. This is not a white box with new text on top.
- Strategy per line (`chooseStrategy`):
  - `in-place`: the object keeps its font, size, colour and place. Used when the font is not embedded in the file
    (a viewer looks letters up by name, so any letter works) or when every new letter already occurs in the old line.
  - `standard-font`: the font inside the file holds only the letters the page uses, so a new letter could show as an
    empty box. The old object is removed and a new one is drawn with the closest built-in font (Helvetica, Times or
    Courier, bold and italic as the old font was), at the same size, colour and baseline.
- A change is checked against the line as it was read (`originalText`). If the file changed in between, the line is
  skipped and the reason is returned in `EditReport.skipped`.

## Limits (the editor says so in one line)

- Letters outside Latin-1 and the Windows punctuation set cannot be drawn with a built-in font. Such a line is refused
  with the letters named (`unsupportedCharacters`), and is edited in place only when the file's own font has them.
- Text drawn as outlines or as an image (a scan) is not text and cannot be edited. OCR first.
- Pieces in different fonts or sizes are separate lines, so a mixed-style line is edited one style at a time.
- Lines do not reflow: a longer sentence runs on past the old end of the line.

## Licences

- `@embedpdf/pdfium` 2.15.1: MIT. It bundles PDFium (Apache-2.0 with BSD-style third-party parts).
- Loaded only on the PDF Editor page; the wasm is a separate lazily fetched file (about 4.6 MB).
