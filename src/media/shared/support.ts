/** What the browser can do, and what we say when it cannot. */

import { ToolError } from '../../shared/errors'

/** True when the browser has WebCodecs, the fast built-in video and audio coders the media tools use. */
export const hasWebCodecs = (
  scope: Record<string, unknown> = globalThis as Record<string, unknown>,
): boolean =>
  typeof scope.VideoEncoder === 'function' &&
  typeof scope.VideoDecoder === 'function' &&
  typeof scope.AudioEncoder === 'function'

export const WEBCODECS_MESSAGE =
  'This browser cannot convert video yet. Open this page in a current Chrome, Edge, Safari or Firefox on a computer, and try again.'

/** Throws a friendly error when WebCodecs is missing. Nothing is uploaded as a fallback. */
export const assertWebCodecs = () => {
  if (!hasWebCodecs()) throw new ToolError(WEBCODECS_MESSAGE, 'media-no-webcodecs')
}

/** The reasons mediabunny gives for leaving a track out, as a message a person can act on. */
export type DiscardReason =
  | 'discarded_by_user'
  | 'max_track_count_reached'
  | 'max_track_count_of_type_reached'
  | 'unknown_source_codec'
  | 'undecodable_source_codec'
  | 'no_encodable_target_codec'
  | 'cannot_copy'
  | 'unknown_maximum_packet_count'

/** Explains why a conversion cannot run, from the reasons its tracks were dropped. */
export const explainDiscards = (reasons: readonly DiscardReason[], formatLabel: string): string => {
  if (reasons.includes('undecodable_source_codec') || reasons.includes('unknown_source_codec')) {
    return 'This browser cannot read the way this file is encoded. Try Chrome or Edge, or export the file again from the app that made it.'
  }
  if (reasons.includes('no_encodable_target_codec')) {
    return `This browser cannot write ${formatLabel} files from this file. Try another format, or Chrome or Edge on a computer.`
  }
  return `This file cannot be turned into ${formatLabel}. Try another format.`
}
