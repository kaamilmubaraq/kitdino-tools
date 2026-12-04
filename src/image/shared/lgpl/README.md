# LGPL code lives only here

`heic.ts` loads **libheif-js** (libheif compiled to WebAssembly), licensed **LGPL-3.0**.

How we keep to the licence:

- It is a separate, lazily loaded module (`await import(...)`): the library is its own chunk, never merged
  or minified together with our code, and we do not modify it.
- Nothing else in this package imports libheif. To replace it, swap the `decodeHeic` function.
- Source and licence: <https://github.com/catdad-experiments/libheif-js> and <https://github.com/strukturag/libheif>.
- The HEVC video codec inside HEIC is patent-encumbered. We only **decode** (never encode) HEIC, and only when the
  browser cannot do it itself (Safari decodes HEIC natively and never loads this file).
