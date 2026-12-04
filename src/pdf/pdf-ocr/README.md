# pdf-ocr

Makes a scanned PDF searchable: select, copy and search the text, with the pages looking exactly as before.
Also gives the plain text. Nothing is uploaded.

- `index.ts` options, the page loop `ocrPages` (page source and reader are passed in), `assembleSearchablePdf`, text and names (tested)
- `web.ts` `openPageSource`: draws pages with pdf.js on `OffscreenCanvas`
- `worker.ts` the page source and the PDF assembly off the main thread, through Comlink

## How

1. pdf.js draws a page at 150, 200 or 300 dpi (capped at 20 megapixels). Pages that already have selectable text are skipped.
2. `createOcr().readForPdf` (`../../image/ocr`) reads the picture with tesseract.js and returns a _text-only_ PDF page:
   the words in an invisible font, positioned over where they are in the picture. tesseract.js does this in its own worker.
3. `assembleSearchablePdf` (pdf-lib) draws that text-only page over the original page, scaled to its size and turned to match
   a rotated page. The original content is never re-encoded, so the file stays about the same size.

Cancel by terminating the two workers (`ocrPages` also stops between pages when its `signal` aborts).

## Licences

`tesseract.js` and its language data (`tessdata_best`): Apache-2.0. `pdfjs-dist`: Apache-2.0. `@cantoo/pdf-lib`: MIT.
