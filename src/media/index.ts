/**
 * Video and audio engines. Everything exported here is safe to import anywhere: the browser-only code
 * (`web.ts` files) does no work until a function is called, and Mediabunny and modern-gif load lazily.
 *
 * Needs WebCodecs for converting and compressing (feature-detect with `hasWebCodecs`); the recorders need `MediaRecorder`.
 */

export * from './audio-trim'
export * from './audio-trim/web'
export * from './media-compress'
export * from './media-compress/web'
export * from './media-convert'
export * from './media-convert/web'
export * from './media-trim'
export * from './media-trim/web'
export * from './recorder'
export * from './recorder/web'
export * from './shared/audio'
export * from './shared/bitrate'
export * from './shared/formats'
export { hasWebCodecs, WEBCODECS_MESSAGE } from './shared/support'
export * from './shared/time'
export type { MediaInfo } from './shared/web'
export { probeMedia } from './shared/web'
export * as speechToText from './speech-to-text'
export * from './video-gif'
export * from './video-gif/web'
