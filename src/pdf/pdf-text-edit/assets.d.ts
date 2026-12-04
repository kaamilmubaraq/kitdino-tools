/** Vite turns `?url` imports into a fetchable address. Only the worker uses this one. */
declare module '@embedpdf/pdfium/pdfium.wasm?url' {
  const url: string
  export default url
}
