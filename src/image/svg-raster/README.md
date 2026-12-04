# svg-raster

SVG to PNG, JPG or WebP at any size. Modes: `png`, `jpeg`, `webp`.

- `index.ts` reads the SVG size (width/height with units, or viewBox), fixes the root tag for browsers, plans output size (pure, tested)
- `web.ts` `rasterizeSvg` draws through an `<img>` and a canvas, so it needs a page (not a worker)

An SVG loaded as an image cannot run scripts or load other files, so a hostile SVG is harmless. Text uses fonts installed on the
device; for pixel-identical output everywhere `@resvg/resvg-wasm` (MPL-2.0) is the upgrade path.
