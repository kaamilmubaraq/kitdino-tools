import { ToolError } from '../../shared/errors'
import { bmiCategory, calculateBmi, calculateBmiImperial } from './index'

describe('bmi', () => {
  it('calculates metric BMI with a healthy range', () => {
    expect(calculateBmi(70, 175)).toEqual({
      bmi: 22.9,
      category: 'normal',
      healthyRangeKg: { min: 56.7, max: 76.3 },
    })
  })

  it('calculates imperial BMI', () => {
    expect(calculateBmiImperial(154, 69).bmi).toBe(22.7)
  })

  it('uses the WHO category boundaries', () => {
    expect([18.4, 18.5, 24.9, 25, 30, 35, 40].map(bmiCategory)).toEqual([
      'underweight',
      'normal',
      'normal',
      'overweight',
      'obese-1',
      'obese-2',
      'obese-3',
    ])
  })

  it('rejects impossible measurements', () => {
    expect(() => calculateBmi(0, 170)).toThrow(ToolError)
    expect(() => calculateBmi(70, 20)).toThrow(ToolError)
  })
})
