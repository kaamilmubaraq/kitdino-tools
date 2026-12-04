# recorder

Voice, screen and camera recording with the native `getUserMedia`, `getDisplayMedia` and `MediaRecorder`. Sound from the microphone
and the shared tab is mixed with Web Audio. Pause and resume, a loudness meter, and a Chrome WebM repair (remux, no re-encode) so files have a length.

- `index.ts` recording types, names, clock, session types (pure, tested)
- `web.ts` `startRecording`, `recorderSupport`
