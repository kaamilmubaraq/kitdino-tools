# pdf-compare

Compare two versions of a PDF. Libraries: pdf.js (Apache-2.0) to read and draw, jsdiff (BSD-3-Clause) for words.

| Function                                         | What it does                                                                           |
| ------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `comparePdfText(before, after)`                  | Page-by-page word diff: added, removed, same; changed pages; added/removed pages       |
| `compareTexts(beforePages, afterPages)`          | The same on plain strings (one per page), runs anywhere                                |
| `diffPixels(a, b, width, height, { threshold })` | Pixel diff of two RGBA buffers: count, fraction, boxes of changed regions, red overlay |
| `diffImages(a, b, options)`                      | Same for pages of different sizes (both go top left on a white canvas)                 |
| `web.ts` `openComparison(before, after)`         | Browser: draws matching pages with pdf.js, keeps both files open, returns PNGs         |
| `worker.ts`                                      | `comparePdfText` and the comparison session off the main thread (Comlink)              |

Pages are lined up by number: page 3 against page 3. If the page counts differ, the extra pages are reported as
`added` or `removed`. Moving a page is shown as changes on both pages, not as a move.
Whitespace and line breaks are ignored in the text diff; text is read in pdf.js reading order.
Scanned PDFs have no text to compare (`hasText: false`): use the visual overlay, or OCR them first.
`threshold` is the biggest red, green or blue difference (0 to 255) a pixel may have and still count as unchanged.
