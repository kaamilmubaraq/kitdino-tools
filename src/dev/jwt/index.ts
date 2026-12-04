import { ToolError } from '../../shared/errors'

export interface JwtClaim {
  name: string
  /** Plain-English name for registered claims such as `exp`, otherwise the name again. */
  label: string
  value: unknown
  /** For time claims: the date the number stands for. */
  date?: Date
}

export type JwtTimeStatus = 'valid' | 'expired' | 'not-yet-valid' | 'no-expiry'

export interface DecodedJwt {
  header: Record<string, unknown>
  payload: Record<string, unknown>
  /** The signature part as written (Base64url). It is shown, never checked. */
  signature: string
  /** Header `alg`, for example `HS256`. */
  algorithm: string | undefined
  claims: JwtClaim[]
  /** Whether the token's own `exp` and `nbf` dates have passed. This says nothing about the signature. */
  timeStatus: JwtTimeStatus
  expiresAt: Date | undefined
  issuedAt: Date | undefined
  notBefore: Date | undefined
  /** Always false. This tool decodes; it does not verify the signature, so never trust the content. */
  signatureVerified: false
}

export interface DecodeJwtOptions {
  /** The moment to compare `exp` and `nbf` with. Default: now. */
  now?: Date
}

const CLAIM_LABELS: Record<string, string> = {
  iss: 'Issuer',
  sub: 'Subject',
  aud: 'Audience',
  exp: 'Expires at',
  nbf: 'Not valid before',
  iat: 'Issued at',
  jti: 'Token ID',
}

const TIME_CLAIMS = new Set(['exp', 'nbf', 'iat'])

const secondsToDate = (value: unknown): Date | undefined =>
  typeof value === 'number' && Number.isFinite(value) ? new Date(value * 1000) : undefined

/**
 * Reads the header and payload of a JSON Web Token. It does not check the signature,
 * so nothing it returns proves who made the token.
 */
export async function decodeJwtToken(token: string, options: DecodeJwtOptions = {}): Promise<DecodedJwt> {
  const text = token.trim().replace(/^Bearer\s+/i, '')
  const parts = text.split('.')
  if (parts.length !== 3 || parts.some((part, index) => index < 2 && part === '')) {
    throw new ToolError(
      'A JWT has three parts separated by dots (header.payload.signature). Check that you copied the whole token.',
      'jwt-shape',
    )
  }
  const { decodeJwt, decodeProtectedHeader } = await import('jose')
  let header: Record<string, unknown>
  let payload: Record<string, unknown>
  try {
    header = decodeProtectedHeader(text) as Record<string, unknown>
    payload = decodeJwt(text) as Record<string, unknown>
  } catch (cause) {
    throw new ToolError(
      'The header or payload is not valid Base64url JSON. This does not look like a JWT, or it is an encrypted token (JWE).',
      'jwt-invalid',
      { cause },
    )
  }
  const now = options.now ?? new Date()
  const expiresAt = secondsToDate(payload.exp)
  const notBefore = secondsToDate(payload.nbf)
  const timeStatus: JwtTimeStatus =
    expiresAt && expiresAt <= now
      ? 'expired'
      : notBefore && notBefore > now
        ? 'not-yet-valid'
        : expiresAt
          ? 'valid'
          : 'no-expiry'
  const claims = Object.entries(payload).map(([name, value]): JwtClaim => {
    const date = TIME_CLAIMS.has(name) ? secondsToDate(value) : undefined
    return { name, label: CLAIM_LABELS[name] ?? name, value, ...(date ? { date } : {}) }
  })
  return {
    header,
    payload,
    signature: parts[2]!,
    algorithm: typeof header.alg === 'string' ? header.alg : undefined,
    claims,
    timeStatus,
    expiresAt,
    issuedAt: secondsToDate(payload.iat),
    notBefore,
    signatureVerified: false,
  }
}
