# audio-trim

Cuts a sound to a start and end with a straight-line fade in and fade out. Without fades the sound is copied untouched.
With fades it is written again (M4A, WAV or OGG; MP3 becomes M4A, FLAC becomes WAV). The waveform picker is in the website's UI (wavesurfer.js, BSD-3).

- `index.ts` fade maths on raw samples (pure, tested)
- `web.ts` `trimAudio`
