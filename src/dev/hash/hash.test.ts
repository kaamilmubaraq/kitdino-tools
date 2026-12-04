import { ToolError } from '../../shared/errors'
import { HASH_ALGORITHMS, hashBytes, hashesMatch, hashFile, hashStream, hashWithAll, hmac } from './index'

const KNOWN_ABC: Record<string, string> = {
  md5: '900150983cd24fb0d6963f7d28e17f72',
  sha1: 'a9993e364706816aba3e25717850c26c9cd0d89d',
  sha224: '23097d223405d8228642a477bda255b32aadbce4bda0b3f7e36c9da7',
  sha256: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  sha384: 'cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7',
  'sha3-256': '3a985da74fe225b2045c172d6bd390bd855f086e3e9d525b46bfe24511431532',
  crc32: '352441c2',
  blake3: '6437b3ac38465133ffb63b75273a8db548c558465d79db03fd359c6cd5bd9d85',
}

describe('hashBytes', () => {
  it.each(Object.entries(KNOWN_ABC))(
    '%s of "abc" matches the published value',
    async (algorithm, expected) => {
      expect(await hashBytes('abc', algorithm as never)).toBe(expected)
    },
  )

  it('hashes the empty string and raw bytes the same as text', async () => {
    expect(await hashBytes('', 'sha256')).toBe(
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    )
    expect(await hashBytes(new TextEncoder().encode('abc'), 'md5')).toBe(KNOWN_ABC.md5)
  })

  it('can answer in base64', async () => {
    expect(await hashBytes('abc', 'md5', { encoding: 'base64' })).toBe('kAFQmDzST7DWlj99KOF/cg==')
  })

  it('rejects an unknown algorithm', async () => {
    await expect(hashBytes('x', 'md7' as never)).rejects.toThrowError(ToolError)
  })

  it('returns every algorithm at once', async () => {
    const all = await hashWithAll('abc')
    expect(Object.keys(all)).toEqual([...HASH_ALGORITHMS])
    expect(all.sha1).toBe(KNOWN_ABC.sha1)
  })
})

describe('streaming', () => {
  it('gives the same hash for a file as for the whole data, with progress', async () => {
    const bytes = new Uint8Array(1_000_000).map((_, index) => index % 256)
    const progress: number[] = []
    const streamed = await hashFile(new Blob([bytes]), 'sha256', {
      onProgress: (fraction) => progress.push(fraction),
    })
    expect(streamed).toBe(await hashBytes(bytes, 'sha256'))
    expect(progress.at(-1)).toBe(1)
  })

  it('stops when aborted', async () => {
    const controller = new AbortController()
    controller.abort()
    const stream = new Blob(['abc']).stream() as ReadableStream<Uint8Array>
    await expect(hashStream(stream, 'md5', { signal: controller.signal })).rejects.toThrow()
  })
})

describe('hmac', () => {
  it('matches the RFC 4231 test case 2 (SHA-256)', async () => {
    expect(await hmac('what do ya want for nothing?', 'Jefe', 'sha256')).toBe(
      '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843',
    )
  })

  it('matches the RFC 2202 test case 2 (MD5)', async () => {
    expect(await hmac('what do ya want for nothing?', 'Jefe', 'md5')).toBe('750c783e6ab0b503eaa86e310a5db738')
  })

  it('refuses algorithms HMAC cannot use', async () => {
    await expect(hmac('a', 'k', 'crc32')).rejects.toThrowError(ToolError)
  })
})

describe('hashesMatch', () => {
  it('ignores case and spaces but not empty values', () => {
    expect(hashesMatch('ABC123', ' abc 123\n')).toBe(true)
    expect(hashesMatch('abc', 'abd')).toBe(false)
    expect(hashesMatch('abc', '')).toBe(false)
  })
})
