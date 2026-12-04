# pdf-to-word

PDF to Word. `convertPdfToDocx(bytes, { pages?, includeImages?, keepPageBreaks?, password? })` returns a `.docx` plus counts.
Libraries: pdf.js (reads text and pictures, Apache) and `docx` (writes the file, MIT; loaded only when you convert).

| File         | What it does                                                                                   |
| ------------ | ---------------------------------------------------------------------------------------------- |
| `extract.ts` | pdf.js to plain pieces: text with position, size, bold/italic; pictures from the operator list |
| `layout.ts`  | Pure analysis: lines, headings (by font size, or bold short lines), paragraphs, lists, tables  |
| `docx.ts`    | Document model to .docx: heading styles, real bullet/numbered lists, Word tables, pictures     |
| `png.ts`     | Raw pixels to PNG, for pictures taken out of the PDF                                           |
| `worker.ts`  | Comlink wrapper so big files do not freeze the page                                            |

What it recognises: headings (size at least 12% above the body text; bold one-line titles), paragraphs (wrapped lines
joined, hyphenated words rejoined), bullet and numbered lists with wrapped items, tables where short cells line up in
the same columns on 2+ lines, pictures (not rotated), repeated page headers, footers and page numbers (left out).

What it approximates: multi-column pages are read as one column, text boxes and forms lose their position, table
cells that wrap onto several lines, merged cells, fonts (only Arial, Times and Courier families are chosen), colours,
and ordered lists restart at 1. A PDF with no selectable text (a scan) returns `hasText: false` and `bytes: null`; send it to OCR PDF first.
