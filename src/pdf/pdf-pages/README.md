# pdf-pages

Page-level PDF editing. Library: `@cantoo/pdf-lib` (MIT). Runs anywhere (Node and browsers), no worker needed for normal files.

| Function                                                                 | Mode page                                                       |
| ------------------------------------------------------------------------ | --------------------------------------------------------------- |
| `mergePdfs(sources, { blankBetween, interleave })`                       | merge: pick pages per file, blank page between files, alternate |
| `splitPdf(bytes, { type: 'ranges' \| 'every' \| 'each' })`               | split (also `odd, even` as two files)                           |
| `organizePdf(bytes, plan)`                                               | organize: reorder, rotate, delete, duplicate in one pass        |
| `reversePdf(bytes)`                                                      | reverse                                                         |
| `rotatePdf(bytes, { degrees, pages? })`                                  | rotate (edits in place, keeps everything else)                  |
| `deletePages` / `extractPages(bytes, { pages })`                         | delete, extract                                                 |
| `addPageNumbers(bytes, { position, format, style, digits, font, ... })`  | page numbers; `{n}` `{total}` `{date}`; roman, letters, Bates   |
| `addWatermark(bytes, { text \| image, position, tile, opacity, angle })` | watermark: text or logo, one mark or tiled                      |
| `nUpPdf(bytes, { perSheet: 2 \| 4 \| 6 \| 9, sheet, border })`           | n-up (several pages per sheet, `embedPage`)                     |
| `bookletPdf(bytes, { sheet })` and `bookletOrder(count)`                 | booklet (saddle stitch order, two pages per landscape sheet)    |
| `flattenPdf(bytes)`                                                      | flatten form fields into page content                           |

Page selections are text like `1-3, 5, 8-` or `odd` / `even` (`parsePageRanges`). Stamps respect pages saved with `/Rotate`.

Limits: stamps use built-in Helvetica, so Western European characters only (others give a clear error).
Pages moved into a new file (organize, split, extract, delete, merge) keep their content and the document title,
author and subject, but not form fields, bookmarks or encryption. A password-protected input is saved unprotected.
