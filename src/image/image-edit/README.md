# image-edit

Modes: `resize`, `crop`, `rotate`, `strip`.

- `index.ts` size planning, presets (social sizes, passport sizes), crop ratios, rotation maths (pure, tested)
- `strip.ts` byte-level metadata removal for JPG, PNG and WebP: no re-encoding, so quality is unchanged
- `web.ts` `resizeImage`, `cropImage`, `transformImage`, `stripImageMetadata` and batch versions (browser)
- `worker.ts` the same off the main thread

How: big reductions use pica (MIT, Lanczos-style filter, much sharper than the browser default); everything else uses the
browser's high-quality scaler. `strip.ts` cuts EXIF (including GPS), XMP, IPTC, comments and PNG text chunks, keeps the
colour profile, and (JPEG) keeps a tiny EXIF block with just the rotation so portrait photos stay upright.
Other formats are re-drawn, which also drops all metadata. Passport sizes are a convenience: check your office's rules.
