import { decodeTime, ulid as makeUlid, monotonicFactory } from 'ulid'
import { v4 as makeUuidV4, v7 as makeUuidV7, version as uuidVersion, validate } from 'uuid'
import { secureRandomInt } from '../../privacy/password'
import { ToolError } from '../../shared/errors'

export type IdType = 'uuid-v4' | 'uuid-v7' | 'ulid' | 'nanoid'

export interface IdOptions {
  /** How many ids to make, 1 to 10,000. Default 1. */
  count?: number
  /** UUIDs only: upper-case letters. Default false. */
  uppercase?: boolean
  /** UUIDs only: leave out the hyphens. Default false. */
  noHyphens?: boolean
  /** UUIDs only: wrap in `{}`. Default false. */
  braces?: boolean
  /** NanoID-style only: length. Default 21. */
  size?: number
  /** NanoID-style only: characters to use. Default A-Z, a-z, 0-9, `_` and `-`. */
  alphabet?: string
}

export const MAX_BULK_IDS = 10_000
export const NANOID_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-'

/** A random id of `size` characters, each drawn uniformly from `alphabet` (no modulo bias). */
export function generateNanoId(size = 21, alphabet = NANOID_ALPHABET): string {
  const characters = [...new Set(alphabet)]
  if (!Number.isInteger(size) || size < 1 || size > 256) {
    throw new ToolError('Choose a length from 1 to 256 characters.', 'id-size')
  }
  if (characters.length < 2 || characters.length > 256) {
    throw new ToolError('The alphabet needs between 2 and 256 different characters.', 'id-alphabet')
  }
  return Array.from({ length: size }, () => characters[secureRandomInt(characters.length)]!).join('')
}

function formatUuid(uuid: string, options: IdOptions): string {
  let text = options.noHyphens ? uuid.replaceAll('-', '') : uuid
  if (options.uppercase) text = text.toUpperCase()
  return options.braces ? `{${text}}` : text
}

/** Makes one or many ids of one type. ULIDs and UUID v7 made in one call sort in creation order. */
export function generateIds(type: IdType, options: IdOptions = {}): string[] {
  const { count = 1 } = options
  if (!Number.isInteger(count) || count < 1 || count > MAX_BULK_IDS) {
    throw new ToolError(`Choose a count from 1 to ${MAX_BULK_IDS.toLocaleString('en-US')}.`, 'id-count')
  }
  const makeUlidInOrder = monotonicFactory()
  return Array.from({ length: count }, () => {
    switch (type) {
      case 'uuid-v4':
        return formatUuid(makeUuidV4(), options)
      case 'uuid-v7':
        return formatUuid(makeUuidV7(), options)
      case 'ulid':
        return count > 1 ? makeUlidInOrder() : makeUlid()
      default:
        return generateNanoId(options.size, options.alphabet)
    }
  })
}

export interface UuidInfo {
  valid: boolean
  /** UUID version 1-8, or 0 for the nil UUID. */
  version?: number
  /** For v1 and v7: when the id was made. */
  createdAt?: Date
}

/** Reads a UUID: is it valid, which version, and for v7 when it was created. */
export function inspectUuid(text: string): UuidInfo {
  const uuid = text.trim().replace(/^\{|\}$/g, '')
  const normal = /^[0-9a-f]{32}$/i.test(uuid)
    ? uuid.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5')
    : uuid
  if (!validate(normal)) return { valid: false }
  const version = uuidVersion(normal)
  if (version === 7) {
    return {
      valid: true,
      version,
      createdAt: new Date(parseInt(normal.replaceAll('-', '').slice(0, 12), 16)),
    }
  }
  return { valid: true, version }
}

/** The creation time stored inside a ULID. */
export function ulidTime(text: string): Date {
  try {
    return new Date(decodeTime(text.trim().toUpperCase()))
  } catch (cause) {
    throw new ToolError(
      'This is not a valid ULID. It should be 26 characters from 0-9 and A-Z.',
      'ulid-invalid',
      { cause },
    )
  }
}
