import { ToolError } from '../../shared/errors'
import { baseTable, convertBase, parseInBase } from './index'

describe('number-base', () => {
  it('converts between common bases', () => {
    expect(convertBase('255', 10, 16)).toBe('ff')
    expect(convertBase('ff', 16, 2)).toBe('11111111')
    expect(convertBase('0b1010', 2, 10)).toBe('10')
    expect(convertBase('-0x1F', 16, 10)).toBe('-31')
    expect(convertBase('1 000 000', 10, 36)).toBe('lfls')
  })

  it('handles numbers larger than 2^53', () => {
    expect(convertBase('18446744073709551616', 10, 16)).toBe('10000000000000000')
  })

  it('builds a table', () => {
    expect(baseTable('10', 8)).toEqual({ binary: '1000', octal: '10', decimal: '8', hex: '8' })
  })

  it('explains bad input', () => {
    expect(() => parseInBase('12', 2)).toThrow(/not a digit in base 2/u)
    expect(() => parseInBase('', 10)).toThrow(ToolError)
    expect(() => convertBase('1', 10, 37)).toThrow(ToolError)
  })
})
