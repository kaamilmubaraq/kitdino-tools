# pdf-editor

The pure parts behind the PDF Editor page: blank page sizes, the name of the saved file, a check for PDFs whose pages are
added, and the record of the unsaved-work copy that the page keeps in IndexedDB.

The editor itself (viewer, page thumbnails, text and shape tools, redaction, undo) is the page, built on EmbedPDF
(`@embedpdf/react`, `@embedpdf/engine`: Apache-2.0, PDFium compiled to WebAssembly). It writes real PDF annotations, and
redaction removes the content from the file instead of flattening pages to pictures. Changing the words already in the
PDF is a kitdino original and lives in the private package.

- `pages.ts` `blankPageSize`, `PAGE_SIZES`
- `files.ts` `editedFileName`, `checkInsertablePdf` (uses `pdf-info`, so a locked file gets a clear message)
- `recovery.ts` `RecoveryEntry`, `isOfferable`, `ageOf`

No DOM, no storage: everything here is plain data in, plain data out.
