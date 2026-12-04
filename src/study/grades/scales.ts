/** Grade scales and the tables that turn letters and percentages into grade points. */

export type GpaScaleId = 'us-4' | 'us-4-plain' | 'us-weighted-5' | 'uk-4'

export type CourseLevel = 'regular' | 'honors' | 'ap'

export interface GpaScale {
  id: GpaScaleId
  name: string
  /** Highest grade point a regular course can earn. */
  max: number
  /** Letter grades and the points they are worth. */
  letters: Readonly<Record<string, number>>
  /** Lowest percentage for each grade point, from best to worst. */
  percentBands: readonly { min: number; points: number }[]
  /** Extra points for harder courses (weighted scales only). */
  levelBonus?: Readonly<Record<CourseLevel, number>>
}

const PLUS_MINUS: Record<string, number> = {
  'A+': 4.0,
  A: 4.0,
  'A-': 3.7,
  'B+': 3.3,
  B: 3.0,
  'B-': 2.7,
  'C+': 2.3,
  C: 2.0,
  'C-': 1.7,
  'D+': 1.3,
  D: 1.0,
  'D-': 0.7,
  F: 0,
}

const US_BANDS = [
  { min: 93, points: 4.0 },
  { min: 90, points: 3.7 },
  { min: 87, points: 3.3 },
  { min: 83, points: 3.0 },
  { min: 80, points: 2.7 },
  { min: 77, points: 2.3 },
  { min: 73, points: 2.0 },
  { min: 70, points: 1.7 },
  { min: 67, points: 1.3 },
  { min: 63, points: 1.0 },
  { min: 60, points: 0.7 },
  { min: 0, points: 0 },
] as const

export const GPA_SCALES: Readonly<Record<GpaScaleId, GpaScale>> = {
  'us-4': {
    id: 'us-4',
    name: 'US 4.0 with plus and minus',
    max: 4,
    letters: PLUS_MINUS,
    percentBands: US_BANDS,
  },
  'us-4-plain': {
    id: 'us-4-plain',
    name: 'US 4.0 without plus and minus',
    max: 4,
    letters: { A: 4, B: 3, C: 2, D: 1, F: 0 },
    percentBands: [
      { min: 90, points: 4 },
      { min: 80, points: 3 },
      { min: 70, points: 2 },
      { min: 60, points: 1 },
      { min: 0, points: 0 },
    ],
  },
  'us-weighted-5': {
    id: 'us-weighted-5',
    name: 'US weighted 5.0 (honors and AP)',
    max: 4,
    letters: PLUS_MINUS,
    percentBands: US_BANDS,
    levelBonus: { regular: 0, honors: 0.5, ap: 1 },
  },
  'uk-4': {
    id: 'uk-4',
    name: 'UK degree marks on a 4.0 scale',
    max: 4,
    letters: { First: 4, '2:1': 3.3, '2:2': 2.7, Third: 2, Fail: 0 },
    percentBands: [
      { min: 70, points: 4 },
      { min: 60, points: 3.3 },
      { min: 50, points: 2.7 },
      { min: 40, points: 2 },
      { min: 0, points: 0 },
    ],
  },
}

/** UK honours class for a percentage mark. */
export const ukClass = (
  percent: number,
): 'First' | 'Upper second (2:1)' | 'Lower second (2:2)' | 'Third' | 'Fail' => {
  if (percent >= 70) return 'First'
  if (percent >= 60) return 'Upper second (2:1)'
  if (percent >= 50) return 'Lower second (2:2)'
  if (percent >= 40) return 'Third'
  return 'Fail'
}
