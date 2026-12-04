/** favicon in the browser. Needs `createImageBitmap` and `OffscreenCanvas` (page or Web Worker). */

import { encodeIco, renderSquare, withDecoded } from '../shared/web'
import {
  buildHeadSnippet,
  buildManifest,
  FAVICON_ICO_SIZES,
  FAVICON_PNGS,
  type FaviconFile,
  type FaviconOptions,
  type FaviconSet,
  resolveFaviconOptions,
} from './index'

/** Makes the whole favicon set from one picture (PNG, JPG, WebP, SVG ...). A square picture of 512 px or more is best. */
export const generateFavicons = async (
  source: Blob | File,
  options: FaviconOptions = {},
): Promise<FaviconSet> => {
  const settings = resolveFaviconOptions(options)

  return withDecoded(
    source,
    async ({ bitmap, width, height, format }) => {
      const files: FaviconFile[] = []
      const warnings: string[] = []
      if (format !== 'svg' && Math.min(width, height) < 512) {
        warnings.push(
          'This picture is smaller than 512 px, so the largest icons may look soft. Use a bigger one if you can.',
        )
      }

      const look = { fit: settings.fit, padding: settings.padding }
      files.push({
        name: 'favicon.ico',
        blob: await encodeIco(bitmap, FAVICON_ICO_SIZES, look),
        purpose: 'Classic icon used by older browsers and Windows',
      })
      for (const [index, icon] of FAVICON_PNGS.entries()) {
        options.signal?.throwIfAborted()
        const canvas = await renderSquare(bitmap, icon.size, {
          ...look,
          ...(icon.opaque && { background: settings.backgroundColor }),
        })
        files.push({
          name: icon.name,
          blob: await canvas.convertToBlob({ type: 'image/png' }),
          purpose: icon.purpose,
        })
        options.onProgress?.((index + 1) / (FAVICON_PNGS.length + 1))
      }
      files.push({
        name: 'site.webmanifest',
        blob: new Blob([buildManifest(options)], { type: 'application/manifest+json' }),
        purpose: 'Tells phones how to install your site',
      })

      const { zipSync } = await import('fflate')
      const entries: Record<string, [Uint8Array, { level: 0 }]> = {}
      for (const file of files)
        entries[file.name] = [new Uint8Array(await file.blob.arrayBuffer()), { level: 0 }]
      const zip = new Blob([zipSync(entries) as Uint8Array<ArrayBuffer>], { type: 'application/zip' })
      options.onProgress?.(1)
      return { files, zip, headSnippet: buildHeadSnippet(options), warnings }
    },
    options.signal,
  )
}
