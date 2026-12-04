# favicon

One picture in, a full favicon set out: `favicon.ico` (16, 32, 48), PNGs at 16, 32, 180 (Apple touch icon, opaque),
192 and 512, `site.webmanifest`, the `<head>` lines, and everything in one ZIP (fflate).

- `index.ts` file list, manifest and head snippet builders (pure, tested)
- `web.ts` `generateFavicons` (browser); `worker.ts` for non-SVG sources

The ICO writer (`../shared/containers.ts`) embeds PNGs, which every browser and Windows Vista+ read.
