import type { PDFDocument } from '@cantoo/pdf-lib'
import { loadPdf, loadPdfLib, pdfInput } from '../shared/load'

/** The document properties people look at and edit. */
export interface PdfMetadata {
  title?: string
  author?: string
  subject?: string
  keywords?: string
  creator?: string
  producer?: string
  created?: Date
  modified?: Date
}

export interface PdfInfo {
  /** Missing when the file is encrypted and its page list is hidden until you give the password. */
  pageCount?: number
  /** True when the file needs a password (or had one removed by the password you gave). */
  encrypted: boolean
  /** Empty for an encrypted file opened without its password. */
  metadata: PdfMetadata
  /** Size of the first page in points (1 point = 1/72 inch), as displayed. */
  firstPage?: { width: number; height: number }
  fileSize: number
}

export interface InfoOptions {
  /** Password that opens the file, if it has one. */
  password?: string
}

/** Text fields of {@link PdfMetadata} that can be edited. An empty string removes the field. */
export type MetadataEdit = Partial<
  Pick<PdfMetadata, 'title' | 'author' | 'subject' | 'keywords' | 'creator' | 'producer'>
>

export interface UpdateOptions extends InfoOptions {
  /** Drop the whole info dictionary and the XMP packet: author, dates, software, everything. */
  removeAll?: boolean
}

const FIELD_KEYS = {
  title: 'Title',
  author: 'Author',
  subject: 'Subject',
  keywords: 'Keywords',
  creator: 'Creator',
  producer: 'Producer',
} as const satisfies Record<keyof MetadataEdit, string>

/** Encrypted files that pack their page list in object streams cannot be counted without the password. */
function hiddenPageCount(doc: PDFDocument): { pageCount?: number } {
  try {
    return { pageCount: doc.getPageCount() }
  } catch {
    return {}
  }
}

/** Reads page count, size, metadata and whether the file is encrypted. */
export async function readPdfInfo(bytes: Uint8Array, options: InfoOptions = {}): Promise<PdfInfo> {
  const probe = await loadPdf(bytes, { ignoreEncryption: true })
  const encrypted = probe.isEncrypted
  if (encrypted && options.password === undefined) {
    return { ...hiddenPageCount(probe), encrypted, metadata: {}, fileSize: bytes.length }
  }
  const doc = encrypted ? await loadPdf(pdfInput(bytes, options.password)) : probe
  const first = doc.getPageCount() > 0 ? doc.getPage(0) : undefined
  const rotated = first ? first.getRotation().angle % 180 !== 0 : false
  const size = first?.getSize()
  const metadata: PdfMetadata = {}
  const text = {
    title: doc.getTitle(),
    author: doc.getAuthor(),
    subject: doc.getSubject(),
    keywords: doc.getKeywords(),
    creator: doc.getCreator(),
    producer: doc.getProducer(),
  }
  for (const [key, value] of Object.entries(text)) if (value) metadata[key as keyof typeof text] = value
  const created = doc.getCreationDate()
  const modified = doc.getModificationDate()
  if (created) metadata.created = created
  if (modified) metadata.modified = modified
  return {
    pageCount: doc.getPageCount(),
    encrypted,
    metadata,
    ...(size ? { firstPage: rotated ? { width: size.height, height: size.width } : size } : {}),
    fileSize: bytes.length,
  }
}

/**
 * Edits title, author and the other text properties, or removes them all.
 * Nothing else in the file changes. An encrypted file is saved without its password.
 */
export async function updatePdfInfo(
  bytes: Uint8Array,
  changes: MetadataEdit,
  options: UpdateOptions = {},
): Promise<Uint8Array> {
  const { PDFDict, PDFName } = await loadPdfLib()
  const doc = await loadPdf(pdfInput(bytes, options.password))
  const info = doc.context.lookupMaybe(doc.context.trailerInfo.Info, PDFDict)

  if (options.removeAll) {
    for (const key of info?.keys() ?? []) info?.delete(key)
    doc.catalog.delete(PDFName.of('Metadata'))
    return doc.save()
  }

  const setters = {
    title: (value: string) => doc.setTitle(value),
    author: (value: string) => doc.setAuthor(value),
    subject: (value: string) => doc.setSubject(value),
    keywords: (value: string) => doc.setKeywords([value]),
    creator: (value: string) => doc.setCreator(value),
    producer: (value: string) => doc.setProducer(value),
  }
  for (const field of Object.keys(FIELD_KEYS) as (keyof MetadataEdit)[]) {
    const value = changes[field]
    if (value === undefined) continue
    if (value === '') info?.delete(PDFName.of(FIELD_KEYS[field]))
    else setters[field](value)
  }
  return doc.save()
}
