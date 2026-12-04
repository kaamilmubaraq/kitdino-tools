/** archive helpers that take browser `File`s and `Blob`s. */

import { ToolError } from '../../shared/errors'
import {
  type ExtractedFile,
  type ExtractOptions,
  extractZip,
  gunzipBytes,
  gzipBytes,
  gzipName,
  listZip,
  safeEntryPath,
  type ZipEntryInfo,
  type ZipEntryInput,
  type ZipOptions,
  zipToChunks,
} from './index'

/** A file the person picked, with the folder path when they dropped a whole folder. */
const pathOf = (file: File) => safeEntryPath(file.webkitRelativePath || file.name)

/** Zips files (and folders, when picked with a folder input) without loading them whole into memory. */
export const zipFiles = async (files: readonly File[], options: ZipOptions = {}): Promise<Blob> => {
  const entries: ZipEntryInput[] = files.map((file) => ({
    path: pathOf(file),
    data: file.stream() as ReadableStream<Uint8Array>,
    modified: new Date(file.lastModified),
  }))
  return new Blob((await zipToChunks(entries, options)) as Uint8Array<ArrayBuffer>[], {
    type: 'application/zip',
  })
}

const bytesOf = async (file: Blob) => new Uint8Array(await file.arrayBuffer())

/** Lists the contents of a ZIP file. */
export const listZipFile = async (file: Blob): Promise<ZipEntryInfo[]> => listZip(await bytesOf(file))

export interface ExtractedBlob {
  path: string
  blob: Blob
}

/** Unpacks files from a ZIP file into Blobs ready to download. */
export const extractZipFile = async (file: Blob, options: ExtractOptions = {}): Promise<ExtractedBlob[]> => {
  const files: ExtractedFile[] = await extractZip(await bytesOf(file), options)
  return files.map(({ path, data }) => ({ path, blob: new Blob([data as Uint8Array<ArrayBuffer>]) }))
}

export interface GzipResult {
  blob: Blob
  name: string
  bytesBefore: number
  bytesAfter: number
}

/** Compresses one file to `.gz`. */
export const gzipFile = async (file: File): Promise<GzipResult> => {
  const out = await gzipBytes(await bytesOf(file))
  return {
    blob: new Blob([out as Uint8Array<ArrayBuffer>], { type: 'application/gzip' }),
    name: gzipName(file.name, 'compress'),
    bytesBefore: file.size,
    bytesAfter: out.length,
  }
}

/** Unpacks one `.gz` file. */
export const gunzipFile = async (file: File): Promise<GzipResult> => {
  if (file.size === 0) throw new ToolError('This file is empty.', 'gzip-empty')
  const out = await gunzipBytes(await bytesOf(file))
  return {
    blob: new Blob([out as Uint8Array<ArrayBuffer>]),
    name: gzipName(file.name, 'extract'),
    bytesBefore: file.size,
    bytesAfter: out.length,
  }
}
