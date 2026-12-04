/**
 * Runs archive jobs off the main thread (see `image/image-convert/worker.ts` for how to call it with Comlink).
 * The progress callback is the last argument, wrapped with `Comlink.proxy`; terminate the worker to cancel.
 */

import { expose } from 'comlink'
import { withProgressArg } from '../../shared/worker-args'
import { extractZipFile, gunzipFile, gzipFile, listZipFile, zipFiles } from './web'

const api = {
  zipFiles: withProgressArg(zipFiles),
  listZipFile,
  extractZipFile: withProgressArg(extractZipFile),
  gzipFile,
  gunzipFile,
}

expose(api)

export type ArchiveWorker = typeof api
