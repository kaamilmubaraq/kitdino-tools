/**
 * Grade suite: GPA (4.0, weighted 5.0, UK), weighted course grade, the score needed on a final exam,
 * and scale conversions (percent, letters, 10-point CGPA). Pure maths, no libraries.
 */
import { ToolError } from '@kitdino/tools/shared/errors'
import { type CourseLevel, GPA_SCALES, type GpaScaleId } from './scales'

export * from './scales'

/** Rounds to `places` decimals without floating point noise (3.4999999 -> 3.5). */
export const roundTo = (value: number, places = 2): number => {
  const factor = 10 ** places
  return Math.round((value + Number.EPSILON) * factor) / factor
}

export interface Course {
  name?: string
  /** Credit hours or units. Use 1 for every course to get a plain average. */
  credits: number
  /** A letter ("B+") or a percentage (87). */
  grade: string | number
  /** For the weighted scale: honors adds 0.5, AP adds 1. Default regular. */
  level?: CourseLevel
}

export interface GpaOptions {
  /** Default `us-4`. */
  scale?: GpaScaleId
}

export interface GradedCourse extends Course {
  points: number
}

export interface GpaResult {
  gpa: number
  totalCredits: number
  qualityPoints: number
  courses: GradedCourse[]
}

/** Grade points for one grade on a scale. Throws a `ToolError` that names the grade it did not understand. */
export const gradePoints = (
  grade: string | number,
  scaleId: GpaScaleId = 'us-4',
  level: CourseLevel = 'regular',
): number => {
  const scale = GPA_SCALES[scaleId]
  let points: number | undefined
  if (typeof grade === 'number' || /^\d+(?:\.\d+)?%?$/u.test(grade.trim())) {
    const percent = typeof grade === 'number' ? grade : Number.parseFloat(grade)
    if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
      throw new ToolError(
        `A percentage must be between 0 and 100, but "${grade}" was entered.`,
        'grade-out-of-range',
      )
    }
    points = scale.percentBands.find((band) => percent >= band.min)?.points
  } else {
    const wanted = grade.trim().toUpperCase()
    points = Object.entries(scale.letters).find(([letter]) => letter.toUpperCase() === wanted)?.[1]
  }
  if (points === undefined) {
    throw new ToolError(`"${grade}" is not a grade on the ${scale.name} scale.`, 'grade-unknown')
  }
  // Extra points do not apply to a failing grade.
  return points > 0 ? points + (scale.levelBonus?.[level] ?? 0) : 0
}

/** Weighted average of grade points. Throws a `ToolError` if there are no courses or credits are not positive. */
export const calculateGpa = (courses: readonly Course[], options: GpaOptions = {}): GpaResult => {
  const { scale = 'us-4' } = options
  if (courses.length === 0)
    throw new ToolError('Add at least one course to calculate a GPA.', 'gpa-no-courses')
  const graded = courses.map((course) => {
    if (!Number.isFinite(course.credits) || course.credits <= 0) {
      throw new ToolError(
        `Credits must be more than 0${course.name ? ` for ${course.name}` : ''}.`,
        'gpa-bad-credits',
      )
    }
    return { ...course, points: gradePoints(course.grade, scale, course.level) }
  })
  const totalCredits = graded.reduce((sum, course) => sum + course.credits, 0)
  const qualityPoints = graded.reduce((sum, course) => sum + course.credits * course.points, 0)
  return {
    gpa: roundTo(qualityPoints / totalCredits),
    totalCredits,
    qualityPoints: roundTo(qualityPoints),
    courses: graded,
  }
}

export interface PriorRecord {
  /** Your GPA so far. */
  gpa: number
  /** Credits you have earned so far. */
  credits: number
}

/** Cumulative GPA after adding new courses to an earlier record. */
export const cumulativeGpa = (
  prior: PriorRecord,
  courses: readonly Course[],
  options: GpaOptions = {},
): GpaResult & { cumulative: number } => {
  if (prior.credits < 0 || prior.gpa < 0)
    throw new ToolError('Earlier credits and GPA cannot be negative.', 'gpa-bad-prior')
  const current = calculateGpa(courses, options)
  const credits = prior.credits + current.totalCredits
  return { ...current, cumulative: roundTo((prior.gpa * prior.credits + current.qualityPoints) / credits) }
}

export interface Assessment {
  name?: string
  /** Points earned. Leave out for work not yet graded. */
  score?: number
  /** Points possible. Default 100. */
  outOf?: number
  /** Share of the course grade, in any unit (percent, points). */
  weight: number
}

export interface WeightedGradeResult {
  /** Grade so far, as a percentage of the graded work. `undefined` when nothing is graded yet. */
  percent: number | undefined
  letter: string | undefined
  /** Weight of the graded work. */
  gradedWeight: number
  /** Weight of work still to do. */
  remainingWeight: number
  totalWeight: number
}

const LETTER_BANDS: readonly (readonly [number, string])[] = [
  [93, 'A'],
  [90, 'A-'],
  [87, 'B+'],
  [83, 'B'],
  [80, 'B-'],
  [77, 'C+'],
  [73, 'C'],
  [70, 'C-'],
  [67, 'D+'],
  [63, 'D'],
  [60, 'D-'],
]

/** Letter for a percentage on the US plus/minus scale ("B+", "F"). */
export const percentToLetter = (percent: number): string =>
  LETTER_BANDS.find(([min]) => percent >= min)?.[1] ?? 'F'

/** Course grade from weighted assignments. Ungraded items count toward `remainingWeight` only. */
export const weightedGrade = (items: readonly Assessment[]): WeightedGradeResult => {
  for (const item of items) {
    if (!Number.isFinite(item.weight) || item.weight < 0)
      throw new ToolError('Weights cannot be negative.', 'grade-bad-weight')
    if (item.outOf !== undefined && item.outOf <= 0)
      throw new ToolError('"Out of" must be more than 0.', 'grade-bad-outof')
  }
  const graded = items.filter((item) => item.score !== undefined)
  const gradedWeight = graded.reduce((sum, item) => sum + item.weight, 0)
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0)
  const earned = graded.reduce((sum, item) => sum + (item.score! / (item.outOf ?? 100)) * item.weight, 0)
  const percent = gradedWeight > 0 ? roundTo((earned / gradedWeight) * 100) : undefined
  return {
    percent,
    letter: percent === undefined ? undefined : percentToLetter(percent),
    gradedWeight,
    remainingWeight: totalWeight - gradedWeight,
    totalWeight,
  }
}

export interface FinalExamInput {
  /** Your grade before the final, in percent. */
  current: number
  /** The course grade you want, in percent. */
  target: number
  /** How much the final counts, in percent of the course grade (1 to 100). */
  finalWeight: number
}

export interface FinalExamResult {
  /** The score needed on the final, in percent. Can be above 100 or below 0. */
  needed: number
  /** False when you would need more than 100%. */
  possible: boolean
  /** True when you already have the target even with a score of 0. */
  alreadySecured: boolean
}

/** Score needed on the final: (target - current x (1 - weight)) / weight. */
export const finalExamNeeded = (input: FinalExamInput): FinalExamResult => {
  const { current, target, finalWeight } = input
  if (![current, target, finalWeight].every(Number.isFinite))
    throw new ToolError('Enter numbers for all three fields.', 'final-bad-number')
  if (finalWeight <= 0 || finalWeight > 100)
    throw new ToolError('The final must count between 1% and 100% of the grade.', 'final-bad-weight')
  const weight = finalWeight / 100
  const needed = roundTo((target - current * (1 - weight)) / weight)
  return { needed, possible: needed <= 100, alreadySecured: needed <= 0 }
}

/** Grade points for a percentage on a scale. */
export const percentToGpa = (percent: number, scale: GpaScaleId = 'us-4'): number =>
  gradePoints(percent, scale)

/** Common ways to turn a 10-point CGPA into a percentage. */
export const CGPA_MULTIPLIERS = { cbse: 9.5, vtu: 10 } as const

/** CGPA on a 10-point scale to percentage. Default multiplier 9.5 (CBSE). */
export const cgpaToPercent = (cgpa: number, multiplier: number = CGPA_MULTIPLIERS.cbse): number => {
  if (cgpa < 0 || cgpa > 10) throw new ToolError('CGPA must be between 0 and 10.', 'cgpa-range')
  return roundTo(cgpa * multiplier)
}

/** Percentage to CGPA on a 10-point scale. The inverse of `cgpaToPercent`. */
export const percentToCgpa = (percent: number, multiplier: number = CGPA_MULTIPLIERS.cbse): number => {
  if (percent < 0 || percent > 100)
    throw new ToolError('A percentage must be between 0 and 100.', 'percent-range')
  return roundTo(percent / multiplier)
}
