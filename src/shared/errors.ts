/** An error whose message is safe and helpful to show to the person using the tool. */
export class ToolError extends Error {
  override name = 'ToolError'

  constructor(
    message: string,
    /** Stable machine-readable reason, for analytics and tests. */
    readonly code: string,
    options?: ErrorOptions,
  ) {
    super(message, options)
  }
}
