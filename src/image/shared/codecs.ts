/**
 * The WebAssembly codecs that weigh 1 MB or more. They download the first time a picture needs them, so a page can
 * ask for them early (`preloadCodec`) and show a download bar while the person is still choosing options.
 * Smaller codecs (JPEG, PNG optimiser, WebP) are not listed: they arrive too fast to be worth a bar.
 */
export type HeavyCodec = 'heic' | 'avif-encode'

/** Download size in megabytes, rounded up. */
export const CODEC_MEGABYTES: Readonly<Record<HeavyCodec, number>> = { heic: 2, 'avif-encode': 4 }

const HEIC_NAME = /\.(heic|heif|hif)$/i

/**
 * Which heavy codecs a set of pictures will need. `output` is the format they are saved as. `nativeHeic` is true for
 * browsers that open HEIC themselves (Safari), which never download the decoder. AVIF input is left out on purpose:
 * every browser that can run this site opens AVIF itself.
 */
export function codecsFor(
  files: readonly { name: string; type: string }[],
  options: { output?: string | undefined; nativeHeic?: boolean } = {},
): HeavyCodec[] {
  const codecs: HeavyCodec[] = []
  if (
    !options.nativeHeic &&
    files.some((file) => HEIC_NAME.test(file.name) || /^image\/hei[cf]/i.test(file.type))
  ) {
    codecs.push('heic')
  }
  if (options.output === 'avif') codecs.push('avif-encode')
  return codecs
}

/** Downloads and starts a codec ahead of its first use. The browser keeps the file, so the real use is instant. */
export async function preloadCodec(codec: HeavyCodec): Promise<void> {
  if (codec === 'heic') {
    const { preloadHeic } = await import('./lgpl/heic')
    return preloadHeic()
  }
  const { init } = await import('@jsquash/avif/encode')
  await init()
}
