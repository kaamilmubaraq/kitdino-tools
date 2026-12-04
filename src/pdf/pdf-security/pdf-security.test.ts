import { ToolError } from '../../shared/errors'
import { readPdfInfo } from '../pdf-info'
import { extractPdfText } from '../pdf-text'
import { runQpdf } from '../shared/qpdf'
import { makeTextPdf, pageTexts } from '../testing/fixtures'
import { protectPdf, unlockPdf } from './index'

describe('protectPdf and unlockPdf', () => {
  it('locks a file so it needs the password, and unlocks it again', async () => {
    const locked = await protectPdf(await makeTextPdf(['secret']), { password: 'open sesame' })
    expect((await readPdfInfo(locked)).encrypted).toBe(true)
    await expect(extractPdfText(locked)).rejects.toMatchObject({ code: 'pdf-encrypted' })
    expect((await extractPdfText(locked, { password: 'open sesame' })).text).toBe('secret')

    const open = await unlockPdf(locked, { password: 'open sesame' })
    expect((await readPdfInfo(open)).encrypted).toBe(false)
    expect(await pageTexts(open)).toEqual(['secret'])
  })

  it('removes restrictions without a password when only permissions are set', async () => {
    // Opens with an empty password but forbids printing and copying.
    const restricted = await runQpdf(await makeTextPdf(['text']), {
      args: (input, output) => [
        '--encrypt',
        '',
        'owner-secret',
        '256',
        '--print=none',
        '--extract=n',
        '--',
        input,
        output,
      ],
    })
    expect((await readPdfInfo(restricted)).encrypted).toBe(true)
    const open = await unlockPdf(restricted)
    expect((await readPdfInfo(open)).encrypted).toBe(false)
    expect(await pageTexts(open)).toEqual(['text'])
  })

  it('says when the password is wrong or missing', async () => {
    const locked = await protectPdf(await makeTextPdf(['a']), { password: 'right' })
    await expect(unlockPdf(locked)).rejects.toMatchObject({ code: 'pdf-encrypted' })
    await expect(unlockPdf(locked, { password: 'wrong' })).rejects.toMatchObject({
      code: 'pdf-wrong-password',
    })
  })

  it('can re-protect a file that already has a password', async () => {
    const first = await protectPdf(await makeTextPdf(['a']), { password: 'one' })
    const second = await protectPdf(first, { password: 'two', currentPassword: 'one' })
    expect(await pageTexts(await unlockPdf(second, { password: 'two' }))).toEqual(['a'])
  })

  it('refuses an empty password and a file that is not a PDF', async () => {
    await expect(protectPdf(await makeTextPdf(['a']), { password: '' })).rejects.toMatchObject({
      code: 'pdf-empty-password',
    })
    await expect(unlockPdf(new Uint8Array([1, 2, 3]))).rejects.toBeInstanceOf(ToolError)
  })

  it('stops when aborted', async () => {
    const controller = new AbortController()
    controller.abort()
    await expect(unlockPdf(await makeTextPdf(['a']), { signal: controller.signal })).rejects.toThrow()
  })
})
