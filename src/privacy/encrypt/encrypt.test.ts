import { ToolError } from '../../shared/errors'
import { decryptBytes, decryptText, encryptBytes, encryptText } from './index'

// Few rounds keep the tests fast; the format stores the number, so decrypting works regardless.
const fast = { iterations: 2000 }

describe('text', () => {
  it('round-trips text, including emoji', async () => {
    const encrypted = await encryptText('secret 🌍 message', 'correct horse', fast)
    expect(encrypted).toMatch(/^[A-Za-z0-9+/]+=*$/)
    expect(encrypted).not.toContain('secret')
    expect(await decryptText(encrypted, 'correct horse')).toBe('secret 🌍 message')
  })

  it('gives a different result every time (fresh salt and IV)', async () => {
    expect(await encryptText('same', 'pw', fast)).not.toBe(await encryptText('same', 'pw', fast))
  })

  it('rejects a wrong password with a plain message', async () => {
    const encrypted = await encryptText('hello', 'right', fast)
    await expect(decryptText(encrypted, 'wrong')).rejects.toThrowError(/Wrong password/)
  })

  it('detects tampering', async () => {
    const bytes = await encryptBytes(new TextEncoder().encode('hello'), 'pw', fast)
    bytes[bytes.length - 1]! ^= 1
    await expect(decryptBytes(bytes, 'pw')).rejects.toThrowError(ToolError)
  })

  it('rejects text that is not ours and empty passwords', async () => {
    await expect(decryptText('aGVsbG8gd29ybGQ=', 'pw')).rejects.toThrowError(/not data encrypted/)
    await expect(decryptText('!!!', 'pw')).rejects.toThrowError(ToolError)
    await expect(encryptText('x', '')).rejects.toThrowError(ToolError)
  })
})

describe('bytes', () => {
  it('round-trips a binary file and keeps the header readable', async () => {
    const file = Uint8Array.from({ length: 100_000 }, (_, index) => index % 256)
    const encrypted = await encryptBytes(file, 'pw', fast)
    expect(Array.from(encrypted.slice(0, 3))).toEqual([0x4b, 0x44, 1])
    expect(encrypted.length).toBe(file.length + 3 + 4 + 16 + 12 + 16)
    expect(await decryptBytes(encrypted, 'pw')).toEqual(file)
  })

  it('encrypts an empty file', async () => {
    expect(await decryptBytes(await encryptBytes(new Uint8Array(0), 'pw', fast), 'pw')).toEqual(
      new Uint8Array(0),
    )
  })
})
