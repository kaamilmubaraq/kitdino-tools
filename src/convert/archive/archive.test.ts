import { zipSync } from 'fflate'
import {
  createZip,
  extractZip,
  gunzipBytes,
  gzipBytes,
  gzipName,
  isAlreadyCompressed,
  listZip,
  safeEntryPath,
  toZippable,
  zipToChunks,
} from './index'

const bytes = (text: string) => new TextEncoder().encode(text)
const textOf = (data: Uint8Array) => new TextDecoder().decode(data)

describe('safeEntryPath', () => {
  it('keeps folders and strips anything that could escape them', () => {
    expect(safeEntryPath('photos/cat.jpg')).toBe('photos/cat.jpg')
    expect(safeEntryPath('..\\..\\evil.txt')).toBe('evil.txt')
    expect(safeEntryPath('/etc/passwd')).toBe('etc/passwd')
    expect(safeEntryPath('C:\\Users\\me\\a.txt')).toBe('Users/me/a.txt')
    expect(safeEntryPath('a/./b//c')).toBe('a/b/c')
    expect(safeEntryPath('../..')).toBe('')
  })
})

describe('createZip / listZip / extractZip', () => {
  const entries = [
    { path: 'readme.txt', data: bytes('hello '.repeat(1000)) },
    { path: 'photos/cat.jpg', data: Uint8Array.from([0xff, 0xd8, 0xff, 1, 2, 3]) },
    { path: 'empty.txt', data: new Uint8Array() },
  ]

  it('round-trips files, folders and an empty file', async () => {
    const zip = await createZip(entries)
    expect((await listZip(zip)).map((entry) => entry.path).sort()).toEqual([
      'empty.txt',
      'photos/cat.jpg',
      'readme.txt',
    ])
    const files = await extractZip(zip)
    const byPath = Object.fromEntries(files.map((file) => [file.path, file.data]))
    expect(textOf(byPath['readme.txt']!)).toBe('hello '.repeat(1000))
    expect([...byPath['photos/cat.jpg']!]).toEqual([0xff, 0xd8, 0xff, 1, 2, 3])
    expect(byPath['empty.txt']).toHaveLength(0)
  })

  it('lists sizes without unpacking, and compresses text but stores photos', async () => {
    const list = await listZip(await createZip(entries))
    const readme = list.find((entry) => entry.path === 'readme.txt')!
    expect(readme.size).toBe(6000)
    expect(readme.compressedSize).toBeLessThan(200)
    const cat = list.find((entry) => entry.path === 'photos/cat.jpg')!
    expect(cat.compressedSize).toBe(cat.size)
    expect(isAlreadyCompressed('A.JPG')).toBe(true)
    expect(isAlreadyCompressed('notes.txt')).toBe(false)
  })

  it('reads from a stream and reports progress', async () => {
    const stream = new Blob([bytes('streamed data')]).stream() as ReadableStream<Uint8Array>
    const progress: number[] = []
    const zip = await createZip(
      [
        { path: 'a.txt', data: stream },
        { path: 'b.txt', data: bytes('b') },
      ],
      {
        onProgress: (fraction) => progress.push(fraction),
      },
    )
    expect(progress).toEqual([0.5, 1])
    expect(textOf((await extractZip(zip, { only: ['a.txt'] }))[0]!.data)).toBe('streamed data')
  })

  it('splits a big file into chunks so memory stays low', async () => {
    const big = new Uint8Array(3 * 1024 * 1024).map((_, index) => (index * 7) % 251)
    const chunks = await zipToChunks([{ path: 'big.bin', data: big }], { level: 0 })
    expect(chunks.length).toBeGreaterThan(2)
    const [file] = await extractZip(await createZip([{ path: 'big.bin', data: big }]))
    expect(file!.data).toEqual(big)
  })

  it('extracts only what was asked for', async () => {
    const files = await extractZip(await createZip(entries), { only: ['empty.txt'] })
    expect(files.map((file) => file.path)).toEqual(['empty.txt'])
  })

  it('cleans hostile paths when creating and extracting (zip slip)', async () => {
    const evil = zipSync({ '../../evil.txt': bytes('x'), 'ok/./fine.txt': bytes('y') })
    expect((await extractZip(evil)).map((file) => file.path).sort()).toEqual(['evil.txt', 'ok/fine.txt'])
    const made = await createZip([{ path: '..\\up.txt', data: bytes('z') }])
    expect((await listZip(made))[0]!.path).toBe('up.txt')
  })

  it('refuses to unpack more than the limit', async () => {
    const zip = await createZip([{ path: 'zeros.bin', data: new Uint8Array(100_000) }])
    await expect(extractZip(zip, { maxBytes: 1000 })).rejects.toThrow(/more data than we can safely handle/)
  })

  it('rejects empty input, duplicate names, bad levels and unusable names', async () => {
    await expect(createZip([])).rejects.toThrow(/at least one file/)
    await expect(
      createZip([
        { path: 'a', data: bytes('1') },
        { path: '/a', data: bytes('2') },
      ]),
    ).rejects.toThrow(/Two files/)
    await expect(createZip([{ path: 'a', data: bytes('1') }], { level: 12 })).rejects.toThrow(/0 to 9/)
    await expect(createZip([{ path: '../', data: bytes('1') }])).rejects.toThrow(/not a usable file name/)
  })

  it('stops when aborted', async () => {
    const controller = new AbortController()
    controller.abort()
    await expect(createZip(entries, { signal: controller.signal })).rejects.toThrow()
  })

  it('says so when the file is not a ZIP', async () => {
    await expect(listZip(bytes('this is not a zip file at all'))).rejects.toThrow(/not a valid ZIP/)
    await expect(extractZip(new Uint8Array())).rejects.toThrow(/not a valid ZIP/)
  })

  it('turns extracted files back into a zippable object', async () => {
    const files = await extractZip(await createZip(entries))
    expect(Object.keys(toZippable(files)).sort()).toEqual(['empty.txt', 'photos/cat.jpg', 'readme.txt'])
  })
})

describe('gzip', () => {
  it('round-trips bytes, with real compression', async () => {
    const data = bytes('abc'.repeat(10_000))
    const packed = await gzipBytes(data)
    expect(packed.length).toBeLessThan(200)
    expect([packed[0], packed[1]]).toEqual([0x1f, 0x8b])
    expect(await gunzipBytes(packed)).toEqual(data)
  })

  it('handles empty input', async () => {
    expect(await gunzipBytes(await gzipBytes(new Uint8Array()))).toHaveLength(0)
  })

  it('rejects files that are not gzip, or are damaged', async () => {
    await expect(gunzipBytes(bytes('plain text, not gzip at all'))).rejects.toThrow(/not a gzip file/)
    const packed = await gzipBytes(bytes('hello hello hello hello'))
    await expect(gunzipBytes(packed.subarray(0, packed.length - 12))).rejects.toThrow(/damaged/)
  })

  it('renames files', () => {
    expect(gzipName('notes.txt', 'compress')).toBe('notes.txt.gz')
    expect(gzipName('notes.txt.gz', 'extract')).toBe('notes.txt')
    expect(gzipName('backup.TGZ', 'extract')).toBe('backup.tar')
    expect(gzipName('weird', 'extract')).toBe('weird.out')
  })
})
