# pdf-images

Images to PDF and PDF to images.

- `imagesToPdf(images, { pageSize: 'a3' | 'a4' | 'a5' | 'letter' | 'legal' | 'fit', orientation, margin })` (`@cantoo/pdf-lib`, MIT).
  Takes JPG and PNG bytes. JPEG photos stored sideways (EXIF orientation 3, 6, 8) are turned upright.
- `renderPdfPages(bytes, { format, dpi, quality, pageNumbers, pages })` (`pages` is text such as `1-3, odd`) in `web.ts` (`pdfjs-dist`, Apache-2.0).
  Needs `OffscreenCanvas`; draws inside a Web Worker. Pages bigger than `maxPixels` are scaled down.
- `toSupportedImage(blob)` in `web.ts` converts WebP, AVIF, GIF and others to PNG for `imagesToPdf`.
- `zipRenderedPages(pages, baseName)` bundles the pictures with `fflate` (MIT).
- `worker.ts` exposes the above through Comlink. Callbacks (`onProgress`, `onPage`) are
  separate last arguments wrapped in `proxy()` (Comlink cannot pass functions inside an options object);
  cancel by terminating the worker (an `AbortSignal` cannot cross the boundary). `@kitdino/tools/pdf/client` re-exports `wrap` and `proxy`.

Rendering needs a real browser; Node tests cover the pure parts (layout, render plan, EXIF, ZIP).
For best output copy `node_modules/pdfjs-dist/{standard_fonts,cmaps,wasm,iccs}` to your static files
and call `configurePdfjs({ standardFontDataUrl, cMapUrl, wasmUrl, iccUrl })`.
