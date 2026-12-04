# image-edit

Modes: `resize`, `crop`, `rotate`, `watermark`, `strip`.

- `index.ts` size planning, presets (social sizes, passport sizes), crop ratios, rotation maths (pure, tested)
- `strip.ts` byte-level metadata removal for JPG, PNG and WebP: no re-encoding, so quality is unchanged
- `web.ts` `resizeImage`, `cropImage`, `transformImage`, `watermarkImage`, `stripImageMetadata` and batch versions (browser)
- `worker.ts` the same off the main thread

How: big reductions use pica (MIT, Lanczos-style filter, much sharper than the browser default); everything else uses the
browser's high-quality scaler. `strip.ts` cuts EXIF (including GPS), XMP, IPTC, comments and PNG text chunks, keeps the
colour profile, and (JPEG) keeps a tiny EXIF block with just the rotation so portrait photos stay upright.
Other formats are re-drawn, which also drops all metadata. Passport sizes are a convenience: check your office's rules.

Options added:

- Resize: `maxSide` (longest side), plus the existing `fit` (`inside`, `cover`, `stretch`) and `allowUpscale`.
- Crop: `rect` (an area dragged on the picture, from react-easy-crop in the website UI, MIT) can now be combined with
  `passport` and `passportDpi`, or `size`, to scale the result.
- Watermark: `text` or `image` (a logo), `size` (percent of the shorter side), `opacity`, `color`, a nine-position `position`,
  `tile` (repeat as a pattern turned by `angle`, -30 by default). Layout maths is pure (`planWatermark`), drawing uses canvas 2D.
- Every mode that saves a picture takes `targetBytes` (JPG, WebP, AVIF: best quality under a size) and `keepMetadata`
  (JPG to JPG: keep EXIF and the colour profile; rotation is reset to upright and the embedded preview picture is erased).
