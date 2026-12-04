# pdf-pages

Page-level PDF editing. Library: `@cantoo/pdf-lib` (MIT). Runs anywhere (Node and browsers), no worker needed for normal files.

| Function                                                       | Mode page                                                |
| -------------------------------------------------------------- | -------------------------------------------------------- |
| `mergePdfs(inputs)`                                            | merge                                                    |
| `splitPdf(bytes, { type: 'ranges' \| 'every' \| 'each' })`     | split                                                    |
| `organizePdf(bytes, plan)`                                     | organize: reorder, rotate, delete, duplicate in one pass |
| `rotatePdf(bytes, { degrees, pages? })`                        | rotate (edits in place, keeps everything else)           |
| `deletePages` / `extractPages(bytes, { pages })`               | delete, extract                                          |
| `addPageNumbers(bytes, { position, format: '{n} / {total}' })` | page numbers                                             |
| `addWatermark(bytes, { text, opacity, angle })`                | watermark                                                |

Page selections are text like `1-3, 5, 8-` (`parsePageRanges`). Stamps respect pages saved with `/Rotate`.

Limits: stamps use built-in Helvetica, so Western European characters only (others give a clear error).
Pages moved into a new file (organize, split, extract, delete, merge) keep their content and the document title,
author and subject, but not form fields, bookmarks or encryption. A password-protected input is saved unprotected.
