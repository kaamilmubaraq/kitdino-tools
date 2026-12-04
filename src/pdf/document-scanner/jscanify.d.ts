/** jscanify ships no types. Only the two functions used here are described. */
declare module 'jscanify/client' {
  interface CornerPoints {
    topLeftCorner?: { x: number; y: number }
    topRightCorner?: { x: number; y: number }
    bottomLeftCorner?: { x: number; y: number }
    bottomRightCorner?: { x: number; y: number }
  }
  export default class Jscanify {
    /** `img` is an OpenCV `Mat`. Returns the biggest contour, or `null`. The caller deletes it. */
    findPaperContour(img: unknown): { delete: () => void } | null
    getCornerPoints(contour: unknown): CornerPoints
  }
}
