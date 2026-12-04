/**
 * Flashcard scheduling with FSRS (ts-fsrs, MIT), the spaced repetition algorithm that decides when a
 * card is due again. This engine only does the scheduling and CSV parsing; storing decks is the UI's job.
 */

import { ToolError } from '@kitdino/tools/shared/errors'
import type { DefaultSchedulerCard } from 'ts-fsrs'

/** FSRS memory state and due date of one card. Dates are `Date` objects; use `reviveSchedule` after JSON. */
export type Schedule = DefaultSchedulerCard

export interface Flashcard {
  id: string
  front: string
  back: string
  schedule: Schedule
}

export const GRADES = ['again', 'hard', 'good', 'easy'] as const
export type Grade = (typeof GRADES)[number]

export interface SchedulerOptions {
  /** Chance of remembering a card when it comes up again. 0.7 to 0.99, default 0.9. */
  desiredRetention?: number
  /** Longest wait between reviews, in days. Default 36500. */
  maximumInterval?: number
}

/** The ts-fsrs rating numbers: Again 1, Hard 2, Good 3, Easy 4. */
const RATING: Record<Grade, 1 | 2 | 3 | 4> = { again: 1, hard: 2, good: 3, easy: 4 }

const createScheduler = async (options: SchedulerOptions) => {
  const { desiredRetention = 0.9, maximumInterval = 36_500 } = options
  if (desiredRetention < 0.7 || desiredRetention > 0.99) {
    throw new ToolError('Desired retention must be between 70% and 99%.', 'fsrs-retention')
  }
  const { DefaultScheduler } = await import('ts-fsrs')
  return DefaultScheduler({ desiredRetention, maximumInterval })
}

/** Makes a new card that is due right away. */
export const newFlashcard = async (front: string, back: string, now = new Date()): Promise<Flashcard> => {
  if (!front.trim() || !back.trim())
    throw new ToolError('A card needs text on both the front and the back.', 'card-empty')
  const scheduler = await createScheduler({})
  return {
    id: crypto.randomUUID(),
    front: front.trim(),
    back: back.trim(),
    schedule: scheduler.newCard({ now }),
  }
}

/** Restores the dates of a schedule that went through JSON (`dueAt` and `lastReviewAt` become `Date`). */
export const reviveSchedule = (
  stored: Omit<Schedule, 'dueAt' | 'lastReviewAt'> & {
    dueAt: string | Date
    lastReviewAt: string | Date | null
  },
): Schedule =>
  ({
    ...stored,
    dueAt: new Date(stored.dueAt),
    lastReviewAt: stored.lastReviewAt ? new Date(stored.lastReviewAt) : null,
  }) as Schedule

export interface ReviewResult {
  schedule: Schedule
  /** When the card comes back. */
  due: Date
}

/** Applies your answer and returns the card's new schedule. The input is not changed. */
export const reviewFlashcard = async (
  card: Flashcard,
  grade: Grade,
  now = new Date(),
  options: SchedulerOptions = {},
): Promise<{ card: Flashcard } & ReviewResult> => {
  const scheduler = await createScheduler(options)
  const { card: schedule } = scheduler.review({ card: card.schedule, grade: RATING[grade], now })
  return { card: { ...card, schedule }, schedule, due: schedule.dueAt }
}

/** When each answer button would bring the card back, for the labels on the buttons. */
export const previewReview = async (
  card: Flashcard,
  now = new Date(),
  options: SchedulerOptions = {},
): Promise<Record<Grade, Date>> => {
  const scheduler = await createScheduler(options)
  const result = { again: now, hard: now, good: now, easy: now }
  for (const item of scheduler.preview({ card: card.schedule, now })) {
    const grade = GRADES[item.grade - 1]
    if (grade) result[grade] = item.card.dueAt
  }
  return result
}

/** "10 min", "3 days", "2 months": a short label for the wait until `due`. */
export const formatInterval = (due: Date, now: Date): string => {
  const minutes = Math.max(0, Math.round((due.getTime() - now.getTime()) / 60_000))
  if (minutes < 1) return 'now'
  if (minutes < 60) return `${minutes} min`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} h`
  const days = Math.round(hours / 24)
  if (days < 31) return `${days} ${days === 1 ? 'day' : 'days'}`
  const months = Math.round(days / 30.4)
  if (months < 12) return `${months} ${months === 1 ? 'month' : 'months'}`
  const years = Math.round((days / 365) * 10) / 10
  return `${years} ${years === 1 ? 'year' : 'years'}`
}

export interface QueueOptions {
  /** Most never-seen cards to include. Default 20. */
  newLimit?: number
}

/** Cards to study now: due cards, oldest first, then up to `newLimit` new ones. */
export const studyQueue = (
  cards: readonly Flashcard[],
  now = new Date(),
  options: QueueOptions = {},
): Flashcard[] => {
  const { newLimit = 20 } = options
  const isNew = (card: Flashcard) => card.schedule.lastReviewAt === null
  const due = cards
    .filter((card) => !isNew(card) && card.schedule.dueAt <= now)
    .sort((a, b) => a.schedule.dueAt.getTime() - b.schedule.dueAt.getTime())
  return [...due, ...cards.filter(isNew).slice(0, newLimit)]
}

export interface DeckImport {
  cards: { front: string; back: string }[]
  /** Rows that were skipped because the front or the back was empty. */
  skipped: number
}

/** Reads a deck from CSV or tab-separated text (Anki export): front in column one, back in column two. */
export const parseDeckCsv = async (text: string): Promise<DeckImport> => {
  const { default: Papa } = await import('papaparse')
  const { data } = Papa.parse<string[]>(text.replace(/^﻿/u, ''), { skipEmptyLines: 'greedy', comments: '#' })
  const rows = data
  const header = rows[0]?.map((cell) => cell.trim().toLowerCase()) ?? []
  const hasHeader =
    ['front', 'question', 'term'].includes(header[0] ?? '') &&
    ['back', 'answer', 'definition'].includes(header[1] ?? '')
  const cards: DeckImport['cards'] = []
  let skipped = 0
  for (const row of hasHeader ? rows.slice(1) : rows) {
    const front = (row[0] ?? '').trim()
    const back = (row[1] ?? '').trim()
    if (front && back) cards.push({ front, back })
    else skipped++
  }
  return { cards, skipped }
}
