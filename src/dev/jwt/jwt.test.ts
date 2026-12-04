import { ToolError } from '../../shared/errors'
import { decodeJwtToken } from './index'

const encode = (value: unknown) =>
  btoa(JSON.stringify(value)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
const token = (payload: unknown, header: unknown = { alg: 'HS256', typ: 'JWT' }) =>
  `${encode(header)}.${encode(payload)}.c2lnbmF0dXJl`

describe('decodeJwtToken', () => {
  const now = new Date('2026-12-04T12:00:00Z')

  it('decodes header, payload and labelled claims', async () => {
    const result = await decodeJwtToken(
      token({ sub: 'user-1', iat: 1796385600, exp: 1796389200, role: 'admin' }),
      { now },
    )
    expect(result.header).toEqual({ alg: 'HS256', typ: 'JWT' })
    expect(result.algorithm).toBe('HS256')
    expect(result.payload.role).toBe('admin')
    expect(result.claims.find((claim) => claim.name === 'sub')?.label).toBe('Subject')
    expect(result.claims.find((claim) => claim.name === 'exp')?.date?.toISOString()).toBe(
      '2026-12-04T13:00:00.000Z',
    )
    expect(result.timeStatus).toBe('valid')
    expect(result.signature).toBe('c2lnbmF0dXJl')
    expect(result.signatureVerified).toBe(false)
  })

  it('reports expired and not-yet-valid tokens, and no expiry', async () => {
    expect((await decodeJwtToken(token({ exp: 1000 }), { now })).timeStatus).toBe('expired')
    expect((await decodeJwtToken(token({ nbf: 1796389200 }), { now })).timeStatus).toBe('not-yet-valid')
    expect((await decodeJwtToken(token({ a: 1 }), { now })).timeStatus).toBe('no-expiry')
  })

  it('accepts a Bearer prefix and whitespace', async () => {
    const result = await decodeJwtToken(`  Bearer ${token({ a: 1 })}\n`)
    expect(result.payload).toEqual({ a: 1 })
  })

  it('explains tokens that are the wrong shape or not JSON', async () => {
    await expect(decodeJwtToken('abc.def')).rejects.toThrowError(/three parts/)
    await expect(decodeJwtToken('abc.def.ghi')).rejects.toThrowError(ToolError)
    await expect(decodeJwtToken('')).rejects.toThrowError(ToolError)
  })
})
