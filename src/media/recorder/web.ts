/**
 * recorder in the browser: voice, screen and camera recording with `getUserMedia`, `getDisplayMedia` and `MediaRecorder`.
 * Everything stays in memory on the device. Sound from several sources is mixed with the Web Audio API.
 */

import { ToolError } from '../../shared/errors'
import { hasWebCodecs } from '../shared/support'
import {
  pickMimeType,
  type RecorderSession,
  type RecorderSupport,
  type Recording,
  recordingName,
  type StartRecordingOptions,
} from './index'

/** What this browser can record. Safe to call on the server: everything is false there. */
export const recorderSupport = (): RecorderSupport => {
  const devices = typeof navigator === 'undefined' ? undefined : navigator.mediaDevices
  const canRecord = typeof MediaRecorder !== 'undefined'
  return {
    voice: canRecord && typeof devices?.getUserMedia === 'function',
    webcam: canRecord && typeof devices?.getUserMedia === 'function',
    screen: canRecord && typeof devices?.getDisplayMedia === 'function',
  }
}

/** Turns the browser's permission errors into something a person can fix. */
const explainDeviceError = (error: unknown, what: string): ToolError | unknown => {
  const name = error instanceof DOMException ? error.name : ''
  if (name === 'NotAllowedError' || name === 'SecurityError') {
    return new ToolError(
      `We were not allowed to use your ${what}. Allow it in the address bar or in your browser settings, then try again.`,
      'recorder-denied',
      { cause: error },
    )
  }
  if (name === 'NotFoundError' || name === 'OverconstrainedError') {
    return new ToolError(
      `We could not find a ${what}. Plug one in or check your system settings, then try again.`,
      'recorder-missing',
      { cause: error },
    )
  }
  if (name === 'NotReadableError') {
    return new ToolError(
      `Your ${what} is being used by another app. Close that app and try again.`,
      'recorder-busy',
      { cause: error },
    )
  }
  return error
}

const acquire = async (get: () => Promise<MediaStream>, what: string) => {
  try {
    return await get()
  } catch (error) {
    throw explainDeviceError(error, what)
  }
}

/** Mixes the sound of several streams into one track, and reports loudness for a meter. */
const mixAudio = (streams: MediaStream[], onLevel?: (level: number) => void) => {
  const context = new AudioContext()
  void context.resume()
  const destination = context.createMediaStreamDestination()
  const analyser = context.createAnalyser()
  analyser.fftSize = 512
  for (const stream of streams) {
    if (stream.getAudioTracks().length) {
      const source = context.createMediaStreamSource(stream)
      source.connect(destination)
      source.connect(analyser)
    }
  }
  const samples = new Uint8Array(analyser.fftSize)
  const meter = onLevel
    ? setInterval(() => {
        analyser.getByteTimeDomainData(samples)
        let peak = 0
        for (const value of samples) peak = Math.max(peak, Math.abs(value - 128) / 128)
        onLevel(Math.min(1, peak * 1.6))
      }, 80)
    : undefined
  return {
    track: destination.stream.getAudioTracks()[0],
    close: () => {
      if (meter) clearInterval(meter)
      void context.close()
    },
  }
}

/** Starts recording. Ask the person first (a button click), because browsers show a permission prompt. */
export const startRecording = async (options: StartRecordingOptions): Promise<RecorderSession> => {
  const support = recorderSupport()
  if (!support[options.kind]) {
    throw new ToolError(
      'This browser cannot record here. Try a current Chrome, Edge, Firefox or Safari.',
      'recorder-unsupported',
    )
  }
  const sources: MediaStream[] = []
  const wantsVideo = options.kind !== 'voice'

  if (options.kind === 'voice') {
    sources.push(
      await acquire(
        () =>
          navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }),
        'microphone',
      ),
    )
  } else if (options.kind === 'webcam') {
    sources.push(
      await acquire(
        () =>
          navigator.mediaDevices.getUserMedia({
            video: { width: { ideal: 1280 }, height: { ideal: 720 } },
            audio: options.microphone !== false,
          }),
        'camera',
      ),
    )
  } else {
    sources.push(
      await acquire(
        () =>
          navigator.mediaDevices.getDisplayMedia({
            video: { frameRate: { ideal: 30 } },
            audio: options.systemAudio === true,
          }),
        'screen',
      ),
    )
    if (options.microphone) {
      try {
        sources.push(
          await acquire(
            () =>
              navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: true, noiseSuppression: true },
              }),
            'microphone',
          ),
        )
      } catch (error) {
        for (const stream of sources)
          stream.getTracks().forEach((track) => {
            track.stop()
          })
        throw error
      }
    }
  }

  const stopSources = () => {
    for (const stream of sources)
      stream.getTracks().forEach((track) => {
        track.stop()
      })
  }

  const audioStreams = sources.filter((stream) => stream.getAudioTracks().length)
  const mixed = audioStreams.length ? mixAudio(audioStreams, options.onLevel) : undefined
  const videoTrack = sources.flatMap((stream) => stream.getVideoTracks())[0]
  const stream = new MediaStream([
    ...(videoTrack ? [videoTrack] : []),
    ...(mixed?.track ? [mixed.track] : []),
  ])

  const mime = pickMimeType(wantsVideo ? 'video' : 'audio', (type) => MediaRecorder.isTypeSupported(type))
  const recorder = new MediaRecorder(stream, {
    ...(mime && { mimeType: mime }),
    ...(wantsVideo && { videoBitsPerSecond: 4_000_000 }),
  })
  const chunks: Blob[] = []
  recorder.addEventListener('dataavailable', (event) => event.data.size && chunks.push(event.data))

  let elapsed = 0
  let resumedAt = performance.now()
  let stopped: Promise<Recording> | undefined
  const clock = setInterval(
    () => options.onTick?.(elapsed + (recorder.state === 'recording' ? performance.now() - resumedAt : 0)),
    250,
  )

  const cleanup = () => {
    clearInterval(clock)
    stopSources()
    mixed?.close()
  }

  const finish = (): Promise<Recording> => {
    stopped ??= new Promise<Recording>((resolve, reject) => {
      if (recorder.state === 'recording') elapsed += performance.now() - resumedAt
      recorder.addEventListener('stop', async () => {
        cleanup()
        const type = recorder.mimeType || mime || (wantsVideo ? 'video/webm' : 'audio/webm')
        const raw = new Blob(chunks, { type })
        if (!raw.size)
          return reject(
            new ToolError(
              'Nothing was recorded. Try again and speak or play something first.',
              'recorder-empty',
            ),
          )
        const blob = await repairRecording(raw, type)
        resolve({
          blob,
          name: recordingName(options.kind, new Date(), type),
          mime: type,
          duration: elapsed,
          hasVideo: wantsVideo,
        })
      })
      if (recorder.state !== 'inactive') recorder.stop()
      else cleanup()
    })
    return stopped
  }

  // The browser's own "Stop sharing" button ends the screen track.
  videoTrack?.addEventListener('ended', () => {
    if (recorder.state !== 'inactive' && options.onEnded) void finish().then(options.onEnded)
  })
  options.signal?.addEventListener('abort', () => session.cancel(), { once: true })

  const session: RecorderSession = {
    stream,
    get state() {
      return recorder.state === 'recording' ? 'recording' : recorder.state === 'paused' ? 'paused' : 'stopped'
    },
    pause() {
      if (recorder.state !== 'recording') return
      elapsed += performance.now() - resumedAt
      recorder.pause()
    },
    resume() {
      if (recorder.state !== 'paused') return
      resumedAt = performance.now()
      recorder.resume()
    },
    stop: finish,
    cancel() {
      chunks.length = 0
      stopped = Promise.reject(new DOMException('Cancelled', 'AbortError'))
      stopped.catch(() => {})
      if (recorder.state !== 'inactive') recorder.stop()
      cleanup()
    },
  }
  recorder.start(1000)
  return session
}

/**
 * Chrome's WebM recordings have no length or seek table, so players cannot jump around in them.
 * Copying the packets into a fresh WebM (no re-encoding) fixes that. If anything goes wrong we keep the original.
 */
const repairRecording = async (blob: Blob, mime: string): Promise<Blob> => {
  if (!mime.startsWith('video/webm') && !mime.startsWith('audio/webm')) return blob
  if (!hasWebCodecs()) return blob
  try {
    const { runConversion } = await import('../shared/web')
    const isVideo = mime.startsWith('video/')
    const fixed = await runConversion({
      file: blob,
      format: isVideo ? 'webm' : 'weba',
      copy: { mode: 'forced' },
    })
    return fixed.size > 0 ? new Blob([fixed], { type: mime }) : blob
  } catch {
    return blob
  }
}
