/**
 * Puts the photo info of an original JPEG (camera, date, location, colour profile) back into a JPEG that was
 * drawn and saved again. Drawing a picture on a canvas drops all of it, so this is how a tool can offer
 * "keep photo info". Bytes only: works anywhere, including Node.
 */

const u16 = (bytes: Uint8Array, at: number) => (bytes[at]! << 8) | bytes[at + 1]!
const text = (bytes: Uint8Array, start: number, length: number) =>
  String.fromCharCode(...bytes.subarray(start, start + length))

/** The marker segments that sit before the picture data, as `[marker, bytes including the 4-byte header]`. */
const headerSegments = (jpeg: Uint8Array): { marker: number; bytes: Uint8Array }[] | undefined => {
  if (jpeg.length < 4 || u16(jpeg, 0) !== 0xffd8) return undefined
  const segments: { marker: number; bytes: Uint8Array }[] = []
  let position = 2
  while (position + 4 <= jpeg.length && jpeg[position] === 0xff) {
    const marker = jpeg[position + 1]!
    if (marker === 0xda || marker === 0xd9) break
    const length = u16(jpeg, position + 2)
    if (length < 2 || position + 2 + length > jpeg.length) return undefined
    segments.push({ marker, bytes: jpeg.subarray(position, position + 2 + length) })
    position += 2 + length
  }
  return segments
}

interface TiffEntry {
  tag: number
  type: number
  /** Where the 4-byte value field of the entry starts, relative to the TIFF block. */
  valueAt: number
}

const ORIENTATION = 0x0112
const THUMBNAIL_OFFSET = 0x0201
const THUMBNAIL_LENGTH = 0x0202

/** Lists the entries of the directory at `directory`, or nothing when the block is cut off. */
const readDirectory = (view: DataView, directory: number, little: boolean): TiffEntry[] => {
  if (directory < 8 || directory + 2 > view.byteLength) return []
  const count = view.getUint16(directory, little)
  const entries: TiffEntry[] = []
  for (let index = 0; index < count; index++) {
    const entry = directory + 2 + index * 12
    if (entry + 12 > view.byteLength) break
    entries.push({
      tag: view.getUint16(entry, little),
      type: view.getUint16(entry + 2, little),
      valueAt: entry + 8,
    })
  }
  return entries
}

/**
 * Edits a copy of the TIFF block of an EXIF segment so it matches a picture that is already upright:
 * the rotation becomes 1 (upright), and the small preview picture is erased, because it would still show the
 * whole original photo after a crop.
 */
const settleExif = (tiff: Uint8Array): void => {
  if (tiff.length < 8) return
  const little = tiff[0] === 0x49 && tiff[1] === 0x49
  if (!little && !(tiff[0] === 0x4d && tiff[1] === 0x4d)) return
  const view = new DataView(tiff.buffer, tiff.byteOffset, tiff.byteLength)
  const first = view.getUint32(4, little)
  const entries = readDirectory(view, first, little)

  const turn = entries.find((entry) => entry.tag === ORIENTATION && entry.type === 3)
  if (turn) view.setUint16(turn.valueAt, 1, little)

  // The directory after the first one describes the preview picture; cut the link and zero its bytes.
  const link = first + 2 + entries.length * 12
  if (link + 4 > view.byteLength) return
  const second = view.getUint32(link, little)
  view.setUint32(link, 0, little)
  const preview = readDirectory(view, second, little)
  const at = preview.find((entry) => entry.tag === THUMBNAIL_OFFSET)
  const size = preview.find((entry) => entry.tag === THUMBNAIL_LENGTH)
  if (at && size) {
    const start = view.getUint32(at.valueAt, little)
    const length = view.getUint32(size.valueAt, little)
    if (start + length <= tiff.length) tiff.fill(0, start, start + length)
  }
}

/**
 * Returns `encoded` with the EXIF block and colour profile of `original` added. The rotation is set to upright
 * (the picture was already turned when it was drawn) and the embedded preview picture is erased.
 * When either file is not a readable JPEG, or the original has nothing to keep, `encoded` comes back unchanged.
 */
export const copyJpegMetadata = (original: Uint8Array, encoded: Uint8Array): Uint8Array => {
  const from = headerSegments(original)
  const to = headerSegments(encoded)
  if (!from || !to) return encoded

  const keep: Uint8Array[] = []
  for (const { marker, bytes } of from) {
    const body = bytes.subarray(4)
    if (marker === 0xe1 && text(body, 0, 6) === 'Exif\0\0' && keep.length === 0) {
      const copy = bytes.slice()
      settleExif(copy.subarray(10))
      keep.push(copy)
    } else if (marker === 0xe2 && text(body, 0, 11) === 'ICC_PROFILE') {
      keep.push(bytes)
    }
  }
  if (keep.length === 0) return encoded

  // The segments go right after the picture's own JFIF header, which readers expect to come first.
  const jfif = to[0]?.marker === 0xe0 ? to[0].bytes.length : 0
  const at = 2 + jfif
  const out = new Uint8Array(encoded.length + keep.reduce((sum, part) => sum + part.length, 0))
  out.set(encoded.subarray(0, at), 0)
  let position = at
  for (const part of keep) {
    out.set(part, position)
    position += part.length
  }
  out.set(encoded.subarray(at), position)
  return out
}
