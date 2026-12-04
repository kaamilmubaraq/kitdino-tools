# background-remove

Cuts the subject out of a picture with an AI model that runs in the browser, then keeps it transparent or puts it on a
colour, a blurred copy of the original, or another picture. Nothing is uploaded.

- `index.ts` model catalogue, mask maths (resize, blur, grow/shrink, sharpen), compositing, option checks (pure, tested)
- `web.ts` `loadSegmenter` (model), `renderCutout` (canvas), `encodeCutout` (PNG or WebP), `removeBackground(s)` (one call)
- `worker.ts` the model off the main thread, through Comlink. Drawing is cheap and stays on the page so sliders feel live.

## How

1. `loadSegmenter` loads a model with `@huggingface/transformers` (WebGPU, or WebAssembly when there is no WebGPU).
   The weights are **never bundled**: they download from the Hugging Face CDN on first use and the browser cache keeps them.
2. `segment` shows the picture to the network and gets a mask (0 = background, 255 = subject), kept at up to 4096 px.
3. `renderCutout` resizes the mask to the output, cleans it (haze removal, edge shift, feather), writes it into the alpha
   channel and paints the background underneath. Blur backgrounds are blurred on a small copy for speed.

## Models and licences

Weights must allow commercial use. Checked on the model cards on 2026-12-04.

| Model         | Repo                                                                  | Licence    | Download                                        | Used for                                                      |
| ------------- | --------------------------------------------------------------------- | ---------- | ----------------------------------------------- | ------------------------------------------------------------- |
| BiRefNet lite | `onnx-community/BiRefNet_lite-ONNX` (from `ZhengPeng7/BiRefNet_lite`) | MIT        | 115 MB fp16 (WebGPU), 224 MB fp32 (WebAssembly) | "High quality": any subject, fine edges. Default with WebGPU. |
| MODNet        | `Xenova/modnet`                                                       | Apache-2.0 | 26 MB fp32                                      | "Fast": people and portraits. Default without WebGPU.         |

Libraries: `@huggingface/transformers` 4.3 (Apache-2.0), which loads ONNX Runtime Web (MIT) from the jsDelivr CDN.

Never use: BRIA RMBG 1.4 / 2.0 (non-commercial weights), `@imgly/background-removal` (AGPL),
`onnx-community/ISNet-ONNX` (AGPL). A test checks that no catalogue entry is one of these.

## Limits

- The mask is at most 4096 px on the long side; bigger pictures get a smoothly enlarged mask.
- MODNet is built for people; use High quality for products and animals.
- BiRefNet on WebAssembly (no WebGPU) works but is slow: tens of seconds a picture.
