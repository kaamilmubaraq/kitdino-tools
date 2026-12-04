/**
 * The unsaved-work copy the editor keeps in the browser (IndexedDB), so a closed tab or a crash loses nothing.
 * Storing it is the page's job; this file says what a copy is and when it is still worth offering back.
 */

/** A copy is offered for a month, then dropped: old documents should not sit in the browser for ever. */
export const RECOVERY_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000

export interface RecoveryEntry {
  /** The name of the file the person opened. */
  name: string
  /** The PDF with every change so far. */
  bytes: Uint8Array
  /** Milliseconds since 1970 of the last save. */
  savedAt: number
}

export function makeRecoveryEntry(name: string, bytes: Uint8Array, now = Date.now()): RecoveryEntry {
  return { name, bytes, savedAt: now }
}

/** Whether a stored value is a copy we wrote, and not too old to offer. */
export function isOfferable(value: unknown, now = Date.now()): value is RecoveryEntry {
  if (typeof value !== 'object' || value === null) return false
  const { name, bytes, savedAt } = value as Partial<RecoveryEntry>
  return (
    typeof name === 'string' &&
    bytes instanceof Uint8Array &&
    bytes.length > 0 &&
    typeof savedAt === 'number' &&
    now - savedAt >= 0 &&
    now - savedAt <= RECOVERY_MAX_AGE_MS
  )
}

export interface Age {
  unit: 'minute' | 'hour' | 'day'
  /** At least 1. */
  count: number
}

/** How long ago, in the largest whole unit, for `Intl.RelativeTimeFormat`. */
export function ageOf(savedAt: number, now = Date.now()): Age {
  const minutes = Math.max(0, Math.floor((now - savedAt) / 60_000))
  if (minutes < 60) return { unit: 'minute', count: Math.max(1, minutes) }
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return { unit: 'hour', count: hours }
  return { unit: 'day', count: Math.floor(hours / 24) }
}
