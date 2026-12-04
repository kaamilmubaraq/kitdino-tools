import type { PDFDocument } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'

/** A PDF as raw bytes, or bytes plus the password that opens it. */
export type PdfInput = Uint8Array | { bytes: Uint8Array; password?: string | undefined }

/** Bundles bytes with an optional password into a {@link PdfInput}. */
export const pdfInput = (bytes: Uint8Array, password?: string): PdfInput =>
  password === undefined ? bytes : { bytes, password }

/** Loads `@cantoo/pdf-lib` on first use so pages that never touch PDFs do not download it. */
export const loadPdfLib = () => import('@cantoo/pdf-lib')

export const ENCRYPTED_MESSAGE = 'This PDF is password protected. Enter the password to open it.'
export const WRONG_PASSWORD_MESSAGE = 'That password is not correct. Check it and try again.'
export const CORRUPT_MESSAGE = 'This file could not be read. It may be damaged or not a PDF.'

const asInput = (input: PdfInput) => (input instanceof Uint8Array ? { bytes: input } : input)

/**
 * Opens a PDF with pdf-lib, turning the library's errors into friendly {@link ToolError}s.
 * Pass `ignoreEncryption` to read structure (page count) of a file you cannot decrypt.
 */
export async function loadPdf(
  input: PdfInput,
  options: { ignoreEncryption?: boolean } = {},
): Promise<PDFDocument> {
  const { PDFDocument, EncryptedPDFError } = await loadPdfLib()
  const { bytes, password } = asInput(input)
  try {
    return await PDFDocument.load(bytes, {
      updateMetadata: false,
      throwOnInvalidObject: false,
      ...(password === undefined ? {} : { password }),
      ...(options.ignoreEncryption ? { ignoreEncryption: true } : {}),
    })
  } catch (error) {
    if (error instanceof EncryptedPDFError)
      throw new ToolError(ENCRYPTED_MESSAGE, 'pdf-encrypted', { cause: error })
    if (error instanceof Error && /password/i.test(error.message)) {
      throw new ToolError(WRONG_PASSWORD_MESSAGE, 'pdf-wrong-password', { cause: error })
    }
    throw new ToolError(CORRUPT_MESSAGE, 'pdf-corrupt', { cause: error })
  }
}

/** Finishes and serialises a document we built or edited. */
export async function savePdf(doc: PDFDocument): Promise<Uint8Array> {
  doc.setProducer('kitdino.com')
  doc.setModificationDate(new Date())
  return doc.save()
}

/** A new empty document that does not stamp the library's own name into the file. */
export async function createPdf(): Promise<PDFDocument> {
  const { PDFDocument } = await loadPdfLib()
  return PDFDocument.create({ updateMetadata: false })
}
