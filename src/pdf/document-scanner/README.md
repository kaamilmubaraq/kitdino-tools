# document-scanner

Turns photos of paper into clean scans: finds the page, flattens its perspective, applies a filter (original, grey,
black and white) and saves the pages as one PDF or as JPG files. Nothing is uploaded.

- `index.ts` corner maths (ordering, validity, output size), filters, page list changes, PDF page placement (pure, tested)
- `web.ts` `detectPage` and `renderPage` (jscanify and OpenCV.js), `buildPdf` (pdf-lib)
- `worker.ts` all of that off the main thread, through Comlink

## How

1. `detectPage` shrinks the photo to 700 px, and jscanify finds the biggest contour and its four corners. Corners are
   named by `orderCorners` and kept only when they form a believable page (convex, at least 15% of the photo).
   When nothing is found the page uses the whole photo and the person drags the corners.
2. `renderPage` warps the area inside the corners to a flat rectangle with OpenCV's perspective transform. The size
   keeps the page's proportions. The filter runs on the pixels (`toScan` is an adaptive threshold, so shadows do not
   turn the page black), then the quarter turn, then a JPEG is encoded.
3. `buildPdf` embeds each JPEG untouched: `fit` pages take the picture's shape, A4 and Letter centre it with a margin.

Photos are read upright (camera rotation applied) and no bigger than 3200 px on the long side. Previews are 900 px;
saved pages are up to 2400 px.

## Libraries and licences

| Library                                   | Licence    | Used for                                                                                 |
| ----------------------------------------- | ---------- | ---------------------------------------------------------------------------------------- |
| `jscanify` 1.4.3                          | MIT        | Finding the page contour and its corners (`jscanify/client`, needs a global `cv`)        |
| `@techstark/opencv-js` 4.12 (OpenCV 4.12) | Apache-2.0 | Contours, perspective warp. About 11 MB, loaded on the first photo, served with the site |
| `@cantoo/pdf-lib`                         | MIT        | Writing the PDF                                                                          |
| `comlink`                                 | Apache-2.0 | Worker calls                                                                             |

jscanify's package root is Node-only and lists `canvas` and `jsdom` as dependencies; only `jscanify/client` is imported,
so neither reaches the browser build. No machine-learning model is used.

## Limits

- Detection looks for the biggest bright-on-dark shape. A page on a similar-coloured table can be missed; the corners
  are always editable.
- Pages are kept in memory as the original photos until saved; very long scans (50+ pages from a 12 MP camera) need a phone with enough memory.
- OpenCV's export has a `then` that never calls back. Never `await` it, return it from a promise or put it in
  `Promise.all`; `loadOpenCv` hands it out inside `{ cv }`.
