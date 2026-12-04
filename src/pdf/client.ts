/**
 * For pages that run an engine in its Web Worker (`./<engine>/worker`).
 * Re-exports Comlink so the page does not need its own copy of it:
 * `wrap(worker)` gives the typed API, `proxy(fn)` lets a callback such as `onProgress` cross over.
 */

export type { Remote } from 'comlink'
export { proxy, wrap } from 'comlink'
