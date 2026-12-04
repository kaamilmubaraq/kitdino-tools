import { ToolError } from '../../shared/errors'
import {
  base64ToBytes,
  bytesToBase64,
  decodeBase64,
  decodeHtml,
  decodeUrl,
  encodeBase64,
  encodeHtml,
  encodeUrl,
} from './index'

describe('base64', () => {
  it('round-trips text with emoji', () => {
    const encoded = encodeBase64('héllo 🌍')
    expect(encoded).toBe('aMOpbGxvIPCfjI0=')
    expect(decodeBase64(encoded)).toBe('héllo 🌍')
  })

  it('supports URL-safe output without padding, and wrapped lines', () => {
    const bytes = new Uint8Array([0xfb, 0xff, 0xfe, 0x01])
    expect(bytesToBase64(bytes)).toBe('+//+AQ==')
    expect(bytesToBase64(bytes, { urlSafe: true })).toBe('-__-AQ')
    expect(
      bytesToBase64(new Uint8Array(100).fill(65), { lineLength: 76 })
        .split('\n')
        .map((line) => line.length),
    ).toEqual([76, 60])
  })

  it('handles large byte arrays', () => {
    const bytes = new Uint8Array(200_000).map((_, index) => index % 251)
    expect(base64ToBytes(bytesToBase64(bytes))).toEqual(bytes)
  })

  it('decodes both alphabets, missing padding, whitespace and data URIs', () => {
    expect(decodeBase64('data:text/plain;base64,aGVs\n bG8')).toBe('hello')
    expect(Array.from(base64ToBytes('-__-AQ'))).toEqual([0xfb, 0xff, 0xfe, 0x01])
  })

  it('explains bad input and binary data', () => {
    expect(() => base64ToBytes('not base64!')).toThrowError(ToolError)
    expect(() => base64ToBytes('abcde')).toThrowError(/Base64/)
    expect(() => decodeBase64('//79')).toThrowError(/not text/)
  })
})

describe('url', () => {
  it('encodes in three modes', () => {
    expect(encodeUrl('a b&c=ü/é')).toBe('a%20b%26c%3D%C3%BC%2F%C3%A9')
    expect(encodeUrl('https://x.com/a b?q=ü', 'full')).toBe('https://x.com/a%20b?q=%C3%BC')
    expect(encodeUrl('a b', 'form')).toBe('a+b')
  })

  it('decodes, with optional plus-as-space', () => {
    expect(decodeUrl('a%20b%C3%BC+c')).toBe('a bü+c')
    expect(decodeUrl('a+b', { plusAsSpace: true })).toBe('a b')
  })

  it('fails clearly on broken input', () => {
    expect(() => decodeUrl('100%')).toThrowError(ToolError)
    expect(() => encodeUrl('\ud800')).toThrowError(ToolError)
  })
})

describe('html entities', () => {
  it('escapes the special characters', () => {
    expect(encodeHtml(`<a href="x">Tom & 'Jerry'</a>`)).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; &#39;Jerry&#39;&lt;/a&gt;',
    )
  })

  it('can escape non-ASCII text with names where known', () => {
    expect(encodeHtml('café €5 😀', { escapeNonAscii: true })).toBe('caf&eacute; &euro;5 &#128512;')
  })

  it('decodes named, decimal and hex entities and leaves unknown ones alone', () => {
    expect(decodeHtml('&lt;b&gt; &amp;amp; &eacute; &#233; &#xE9; &hellip; &notreal; &#0; &#xD800;')).toBe(
      '<b> &amp; é é é … &notreal; � �',
    )
  })
})
