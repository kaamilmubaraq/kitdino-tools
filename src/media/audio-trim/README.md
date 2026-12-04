# audio-trim

Cuts a sound to a start and end with a straight-line fade in and fade out. Without fades or volume changes the sound is copied untouched.
With fades, a volume other than 100%, or normalize, it is written again (M4A, WAV or OGG; MP3 becomes M4A, FLAC becomes WAV).
`volume` is 0-300% with a soft limiter; `normalize` scans the kept range for its peak and lifts it to about -1 dBFS.
The waveform picker is in the website's UI (wavesurfer.js, BSD-3).

- `index.ts` fade maths on raw samples (pure, tested); gain and normalize maths are in `../shared/audio.ts`
- `web.ts` `trimAudio`
