/**
 * Runs the Word to PDF conversion off the main thread. Use with Comlink:
 *
 *   const api = Comlink.wrap<WordToPdfWorker>(new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }))
 *   const result = await api.convert(new Uint8Array(await file.arrayBuffer()), { pageSize: 'a4' }, Comlink.proxy(onProgress))
 *
 * To cancel, terminate the worker.
 */

import { expose, transfer } from 'comlink'
import type { DocxOptions } from './index'
import { type ConvertResult, convertDocx } from './web'

const api = {
  async convert(
    bytes: Uint8Array,
    options: Partial<DocxOptions> = {},
    onProgress?: (fraction: number) => void,
  ): Promise<ConvertResult> {
    const result = await convertDocx(bytes, options, onProgress ? { onProgress } : {})
    return transfer(result, [result.pdf.buffer as ArrayBuffer])
  },
}

expose(api)

export type WordToPdfWorker = typeof api
