import { ToolError } from '../../shared/errors'
import { readPdfInfo } from '../pdf-info'

/** `essay.pdf` becomes `essay-edited.pdf`. A name that already ends in `-edited` stays as it is. */
export function editedFileName(name: string): string {
  const stem = name.replace(/\.pdf$/i, '').trim() || 'document'
  return stem.endsWith('-edited') ? `${stem}.pdf` : `${stem}-edited.pdf`
}

/**
 * Checks a PDF the person wants to add pages from, before the editor takes it.
 * A password-protected file is turned away with a message that says how to go on.
 */
export async function checkInsertablePdf(bytes: Uint8Array): Promise<{ pageCount: number }> {
  const info = await readPdfInfo(bytes)
  if (info.encrypted) {
    throw new ToolError(
      'This PDF is password protected, so its pages cannot be added. Unlock it first with Unlock PDF.',
      'pdf-encrypted',
    )
  }
  return { pageCount: info.pageCount ?? 0 }
}
