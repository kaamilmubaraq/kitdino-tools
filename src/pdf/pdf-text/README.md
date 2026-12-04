# pdf-text

`extractPdfText(bytes, { pages?, password? })` reads selectable text per page with `pdfjs-dist` (Apache-2.0, legacy build).
`hasText` is false for scanned PDFs (pictures of text); OCR is a separate, later tool.
`worker.ts` runs it in a Web Worker through Comlink; `onProgress` is the last argument, wrapped in `proxy()`.
