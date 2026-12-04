/** Body mass index with the WHO adult categories. It is a screening number, not a diagnosis. */
import { ToolError } from '../../shared/errors'
import { roundTo } from '../shared'

export type BmiCategory = 'underweight' | 'normal' | 'overweight' | 'obese-1' | 'obese-2' | 'obese-3'

export interface BmiResult {
  bmi: number
  category: BmiCategory
  /** Weight range for a BMI of 18.5 to 24.9 at this height, in kilograms. */
  healthyRangeKg: { min: number; max: number }
}

/** WHO adult cut-offs. */
export const bmiCategory = (bmi: number): BmiCategory =>
  bmi < 18.5
    ? 'underweight'
    : bmi < 25
      ? 'normal'
      : bmi < 30
        ? 'overweight'
        : bmi < 35
          ? 'obese-1'
          : bmi < 40
            ? 'obese-2'
            : 'obese-3'

/** BMI from kilograms and centimetres. */
export const calculateBmi = (weightKg: number, heightCm: number): BmiResult => {
  if (!(weightKg > 0 && weightKg < 700))
    throw new ToolError('Enter a weight between 1 and 700 kg.', 'bmi-weight')
  if (!(heightCm >= 50 && heightCm <= 275))
    throw new ToolError('Enter a height between 50 and 275 cm.', 'bmi-height')
  const meters = heightCm / 100
  const bmi = weightKg / meters ** 2
  return {
    bmi: roundTo(bmi, 1),
    category: bmiCategory(bmi),
    healthyRangeKg: { min: roundTo(18.5 * meters ** 2, 1), max: roundTo(24.9 * meters ** 2, 1) },
  }
}

/** BMI from pounds and inches. */
export const calculateBmiImperial = (weightLb: number, heightInches: number): BmiResult =>
  calculateBmi(weightLb * 0.45359237, heightInches * 2.54)
