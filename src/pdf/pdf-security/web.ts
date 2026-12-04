/// <reference path="../shared/assets.d.ts" />
import wasmUrl from '@neslinesli93/qpdf-wasm/dist/qpdf.wasm?url'
import { configureQpdf } from '../shared/qpdf'

/**
 * Browser-only, needs a bundler that understands `?url` (Vite, Astro): points qpdf at the
 * `qpdf.wasm` file shipped with the package. Call once before `unlockPdf`, `protectPdf` or `compressPdf`.
 */
export const useBundledQpdf = () => configureQpdf({ wasmUrl })
