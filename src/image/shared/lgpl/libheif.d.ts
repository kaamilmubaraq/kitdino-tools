/** libheif-js ships no types for its ES module bundle; we describe the one thing we import. */
declare module 'libheif-js/libheif-wasm/libheif-bundle.mjs' {
  const factory: (options?: object) => unknown
  export default factory
}
