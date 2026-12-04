# ocr

Reads the text in a photo or screenshot with `tesseract.js` 7 (Apache-2.0). Nothing is uploaded.

- `index.ts` language list, option checks, text tidying (CJK spacing), confidence levels, file names (pure, tested)
- `web.ts` `createOcr` (a reader you can reuse for many pictures), `recognizeImage` (one call)

## How

`createOcr` starts tesseract.js, which runs in its own Web Worker. The engine, its WebAssembly core and the language
data are fetched on first use from the jsDelivr CDN and kept by the browser (IndexedDB), so nothing is bundled and
only the languages a person picks are downloaded. Pictures are decoded with the shared image decoder (so HEIC and
EXIF rotation work), small ones are enlarged 2x and huge ones shrunk, then read.

## Licences

| Part                                                                            | Licence    |
| ------------------------------------------------------------------------------- | ---------- |
| `tesseract.js`, `tesseract.js-core`                                             | Apache-2.0 |
| Language data `@tesseract.js-data/<code>` 4.0.0_best_int (from `tessdata_best`) | Apache-2.0 |

Languages: English, Spanish, Portuguese, French, German, Italian, Polish, Turkish, Russian, Arabic, Japanese, Korean,
Chinese (Simplified and Traditional), Indonesian, Vietnamese, Thai. Each is 0.7 to 3 MB. Up to 4 can be combined.
