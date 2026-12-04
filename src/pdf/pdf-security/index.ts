import { ToolError } from '../../shared/errors'
import { type RunOptions, throwIfAborted } from '../../shared/options'
import { runQpdf } from '../shared/qpdf'

export { configureQpdf } from '../shared/qpdf'

export interface UnlockOptions extends RunOptions {
  /** The password that opens the file. Not needed when only editing or printing is restricted. */
  password?: string
}

/**
 * Saves a copy of the PDF with its encryption removed.
 * Works without a password when the file only restricts printing, copying or editing;
 * a file that asks for a password to open needs that password.
 */
export async function unlockPdf(bytes: Uint8Array, options: UnlockOptions = {}): Promise<Uint8Array> {
  throwIfAborted(options.signal)
  options.onProgress?.(0)
  const password = options.password ?? ''
  const result = await runQpdf(bytes, {
    args: (input, output) => [`--password=${password}`, '--decrypt', input, output],
    passwordGiven: password !== '',
  })
  options.onProgress?.(1)
  return result
}

export interface ProtectOptions extends RunOptions {
  /** Password people must type to open the file. */
  password: string
  /** Password that allows changing the permissions. Default: a random one nobody needs to know. */
  ownerPassword?: string
  /** The password the input already has, if it is protected. */
  currentPassword?: string
  /** What people who open the file may do. Everything is allowed unless set to false. */
  allow?: { printing?: boolean; copying?: boolean; editing?: boolean }
}

const randomPassword = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('')

/** Locks a PDF with a password using AES-256, and optionally forbids printing, copying or editing. */
export async function protectPdf(bytes: Uint8Array, options: ProtectOptions): Promise<Uint8Array> {
  if (!options.password) throw new ToolError('Choose a password first.', 'pdf-empty-password')
  throwIfAborted(options.signal)
  options.onProgress?.(0)
  const { printing = true, copying = true, editing = true } = options.allow ?? {}
  const owner = options.ownerPassword || randomPassword()
  const current = options.currentPassword ?? ''
  const result = await runQpdf(bytes, {
    args: (input, output) => [
      ...(current ? [`--password=${current}`] : []),
      '--encrypt',
      options.password,
      owner,
      '256',
      `--print=${printing ? 'full' : 'none'}`,
      `--extract=${copying ? 'y' : 'n'}`,
      `--modify=${editing ? 'all' : 'none'}`,
      '--',
      input,
      output,
    ],
    passwordGiven: current !== '',
  })
  options.onProgress?.(1)
  return result
}
