import { ToolError } from '@kitdino/tools/shared/errors'
import {
  calculateGpa,
  cgpaToPercent,
  cumulativeGpa,
  finalExamNeeded,
  gradePoints,
  percentToCgpa,
  percentToGpa,
  percentToLetter,
  ukClass,
  weightedGrade,
} from './index'

describe('gradePoints', () => {
  it('reads letters in any case and percentages', () => {
    expect(gradePoints('b+')).toBe(3.3)
    expect(gradePoints(' A- ')).toBe(3.7)
    expect(gradePoints(91)).toBe(3.7)
    expect(gradePoints('85%')).toBe(3.0)
    expect(gradePoints(59)).toBe(0)
  })

  it('adds weighted points for honors and AP but not for an F', () => {
    expect(gradePoints('B', 'us-weighted-5', 'ap')).toBe(4)
    expect(gradePoints('A', 'us-weighted-5', 'honors')).toBe(4.5)
    expect(gradePoints('F', 'us-weighted-5', 'ap')).toBe(0)
  })

  it('supports the plain and UK scales', () => {
    expect(gradePoints('B+', 'us-4')).toBe(3.3)
    expect(gradePoints('B', 'us-4-plain')).toBe(3)
    expect(gradePoints(65, 'uk-4')).toBe(3.3)
    expect(gradePoints('First', 'uk-4')).toBe(4)
  })

  it('explains unknown grades and bad percentages', () => {
    expect(() => gradePoints('Z')).toThrow(ToolError)
    expect(() => gradePoints('B+', 'us-4-plain')).toThrow(/not a grade/u)
    expect(() => gradePoints(120)).toThrow(/between 0 and 100/u)
  })
})

describe('calculateGpa', () => {
  it('weights grade points by credits', () => {
    const result = calculateGpa([
      { name: 'Maths', credits: 4, grade: 'A' },
      { name: 'Art', credits: 2, grade: 'B-' },
      { name: 'PE', credits: 3, grade: 'C+' },
    ])
    expect(result.totalCredits).toBe(9)
    expect(result.gpa).toBe(3.14)
  })

  it('rejects an empty list and zero credits', () => {
    expect(() => calculateGpa([])).toThrow(ToolError)
    expect(() => calculateGpa([{ credits: 0, grade: 'A' }])).toThrow(/Credits/u)
  })

  it('computes a cumulative GPA', () => {
    const result = cumulativeGpa({ gpa: 3.5, credits: 30 }, [{ credits: 15, grade: 'A' }])
    expect(result.gpa).toBe(4)
    expect(result.cumulative).toBe(3.67)
    expect(() => cumulativeGpa({ gpa: -1, credits: 3 }, [{ credits: 3, grade: 'A' }])).toThrow(ToolError)
  })
})

describe('weightedGrade', () => {
  it('averages by weight and tracks work still to do', () => {
    const result = weightedGrade([
      { name: 'Homework', score: 90, weight: 20 },
      { name: 'Midterm', score: 40, outOf: 50, weight: 30 },
      { name: 'Final', weight: 50 },
    ])
    expect(result).toEqual({
      percent: 84,
      letter: 'B',
      gradedWeight: 50,
      remainingWeight: 50,
      totalWeight: 100,
    })
  })

  it('has no grade before anything is graded', () => {
    expect(weightedGrade([{ weight: 50 }]).percent).toBeUndefined()
    expect(weightedGrade([]).percent).toBeUndefined()
  })

  it('rejects negative weights and zero out-of', () => {
    expect(() => weightedGrade([{ score: 1, weight: -1 }])).toThrow(ToolError)
    expect(() => weightedGrade([{ score: 1, outOf: 0, weight: 1 }])).toThrow(ToolError)
  })

  it('maps percentages to letters', () => {
    expect([100, 93, 92.9, 80, 59.9].map(percentToLetter)).toEqual(['A', 'A', 'A-', 'B-', 'F'])
  })
})

describe('finalExamNeeded', () => {
  it('solves for the final score', () => {
    expect(finalExamNeeded({ current: 80, target: 85, finalWeight: 25 })).toEqual({
      needed: 100,
      possible: true,
      alreadySecured: false,
    })
    expect(finalExamNeeded({ current: 70, target: 90, finalWeight: 20 }).needed).toBe(170)
    expect(finalExamNeeded({ current: 70, target: 90, finalWeight: 20 }).possible).toBe(false)
  })

  it('says when the target is already secured', () => {
    expect(finalExamNeeded({ current: 95, target: 70, finalWeight: 20 })).toMatchObject({
      needed: -30,
      alreadySecured: true,
    })
  })

  it('rejects a bad weight', () => {
    expect(() => finalExamNeeded({ current: 80, target: 85, finalWeight: 0 })).toThrow(ToolError)
    expect(() => finalExamNeeded({ current: Number.NaN, target: 85, finalWeight: 20 })).toThrow(ToolError)
  })
})

describe('conversions', () => {
  it('converts percent to points and CGPA to percent', () => {
    expect(percentToGpa(88)).toBe(3.3)
    expect(cgpaToPercent(8)).toBe(76)
    expect(percentToCgpa(76)).toBe(8)
    expect(() => cgpaToPercent(11)).toThrow(ToolError)
  })

  it('names UK degree classes', () => {
    expect([72, 65, 55, 45, 30].map(ukClass)).toEqual([
      'First',
      'Upper second (2:1)',
      'Lower second (2:2)',
      'Third',
      'Fail',
    ])
  })
})
