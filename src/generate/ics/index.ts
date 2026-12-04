import { ToolError } from '@kitdino/tools/shared/errors'

export interface IcsEvent {
  title: string
  /** Start moment. For an all-day event only the date part (in `timeZone`-free UTC terms) is used: pass `new Date('2026-12-25')`. */
  start: Date
  /** End moment. Default: one hour after `start`, or the next day for all-day events. */
  end?: Date
  /** A whole-day event with no clock time. Default false. */
  allDay?: boolean
  description?: string
  location?: string
  url?: string
  /** Minutes before the start to show a reminder. Leave out for none. */
  reminderMinutes?: number
  /** Repeat every day, week, month or year. */
  repeat?: { frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'; count?: number }
  /** Stable id so re-importing updates the event. Default: random. */
  uid?: string
  /** Time the file was made. Default now. */
  now?: Date
}

const pad = (value: number) => String(value).padStart(2, '0')

const formatUtc = (date: Date) =>
  `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`

const formatDay = (date: Date) =>
  `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}`

/** RFC 5545 text escaping. */
const escapeText = (value: string) => value.replace(/([;,])/g, '\\$1').replace(/\r?\n/g, '\\n')

/** Lines may not be longer than 75 bytes; continuation lines start with one space. */
function fold(line: string): string {
  const encoder = new TextEncoder()
  const pieces: string[] = []
  let current = ''
  let bytes = 0
  for (const character of line) {
    const size = encoder.encode(character).length
    if (bytes + size > (pieces.length === 0 ? 75 : 74)) {
      pieces.push(current)
      current = ''
      bytes = 0
    }
    current += character
    bytes += size
  }
  pieces.push(current)
  return pieces.join('\r\n ')
}

/** Builds the text of an `.ics` calendar file with one event. Open it in Google, Apple or Outlook Calendar. */
export function buildIcsEvent(event: IcsEvent): string {
  const { title, start, allDay = false, description, location, url, reminderMinutes, repeat } = event
  if (title.trim() === '') throw new ToolError('Give the event a title.', 'ics-title')
  if (Number.isNaN(start.getTime())) throw new ToolError('The start date is not valid.', 'ics-start')
  const end = event.end ?? new Date(start.getTime() + (allDay ? 86_400_000 : 3_600_000))
  if (end.getTime() <= start.getTime()) throw new ToolError('The event must end after it starts.', 'ics-end')
  const uid = event.uid ?? `${crypto.randomUUID()}@kitdino.com`
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//kitdino.com//Calendar Event//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${formatUtc(event.now ?? new Date())}`,
    allDay ? `DTSTART;VALUE=DATE:${formatDay(start)}` : `DTSTART:${formatUtc(start)}`,
    allDay ? `DTEND;VALUE=DATE:${formatDay(end)}` : `DTEND:${formatUtc(end)}`,
    `SUMMARY:${escapeText(title.trim())}`,
  ]
  if (description) lines.push(`DESCRIPTION:${escapeText(description)}`)
  if (location) lines.push(`LOCATION:${escapeText(location)}`)
  if (url) lines.push(`URL:${url}`)
  if (repeat) lines.push(`RRULE:FREQ=${repeat.frequency}${repeat.count ? `;COUNT=${repeat.count}` : ''}`)
  if (reminderMinutes !== undefined) {
    lines.push(
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeText(title.trim())}`,
      `TRIGGER:-PT${Math.max(0, Math.trunc(reminderMinutes))}M`,
      'END:VALARM',
    )
  }
  lines.push('END:VEVENT', 'END:VCALENDAR')
  return `${lines.map(fold).join('\r\n')}\r\n`
}
