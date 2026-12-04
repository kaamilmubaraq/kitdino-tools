/**
 * Runs the favicon generator off the main thread (see `image-convert/worker.ts` for how to call it with Comlink).
 * An SVG source needs the page, so draw SVG logos on the main thread instead.
 */

import { expose } from 'comlink'
import { withProgressArg } from '../../shared/worker-args'
import { generateFavicons } from './web'

const api = { generateFavicons: withProgressArg(generateFavicons) }

expose(api)

export type FaviconWorker = typeof api
