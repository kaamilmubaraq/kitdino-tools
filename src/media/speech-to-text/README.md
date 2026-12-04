# speech-to-text

Turns speech in an audio or video file (or a microphone recording) into text with timestamps, using OpenAI Whisper
running in the browser. Nothing is uploaded.

- `index.ts` model catalogue, language list, segments, SRT / WebVTT / plain text, mix-down and resampler (pure, tested)
- `web.ts` `decodeAudio` (Mediabunny, 16 kHz mono, in pieces), `decodeWithWebAudio` (fallback), `loadTranscriber`
- `worker.ts` decoding and Whisper off the main thread, through Comlink. The decoded sound stays in the worker.

## How

1. `decodeAudio` reads the first audio track with Mediabunny (the browser's WebCodecs decoders), mixes it to mono and
   resamples to 16 kHz piece by piece, so a long lecture is never held at its original rate. `decodeWithWebAudio` is the
   fallback for formats WebCodecs cannot decode.
2. `loadTranscriber` loads a Whisper model with `@huggingface/transformers` (WebGPU, or WebAssembly without it). The
   weights are never bundled: they download from the Hugging Face CDN on first use and the browser cache keeps them.
3. `transcribe` runs 30-second windows with 5 seconds of overlap, so words at the edges are not lost. Language is
   auto-detected unless one is given.
4. `toSegments` cleans the result (trims text, fixes times, collapses Whisper's repeated lines over silence).

## Models and licences

Checked on the model cards on 2026-12-04. Both are OpenAI Whisper weights converted to ONNX.

| Model        | Repo                          | Licence    | Download                                                                 | Used for                                       |
| ------------ | ----------------------------- | ---------- | ------------------------------------------------------------------------ | ---------------------------------------------- |
| Whisper tiny | `Xenova/whisper-tiny`         | Apache-2.0 | 41 MB (8-bit, both devices)                                              | Default without WebGPU. Clear speech.          |
| Whisper base | `onnx-community/whisper-base` | Apache-2.0 | 206 MB with WebGPU (fp32 encoder, 4-bit decoder), 77 MB 8-bit without it | Default with WebGPU. Better in every language. |

Libraries: `@huggingface/transformers` 4.3 (Apache-2.0) which loads ONNX Runtime Web (MIT) from the jsDelivr CDN;
`mediabunny` (MPL-2.0).

## Limits

- Sound up to 3 hours. Longer files are refused with a message to split them.
- Whisper tiny is weak outside English and in noise; base is clearly better.
- Auto-detection uses the first 30 seconds; for mixed-language recordings pick the language.
- Whisper can invent text over silence or music. Repeated lines are collapsed, but the result should be read through.
