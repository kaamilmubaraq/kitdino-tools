import { ToolError } from '../../shared/errors'

export interface CronOptions {
  /** IANA time zone the schedule runs in. Default: the device's zone. */
  timeZone?: string
  /** Show times as 24-hour in the description. Default false. */
  use24HourTime?: boolean
}

export interface CronAnalysis {
  valid: true
  /** "At 09:00 AM, Monday through Friday". */
  description: string
  /** Next run times as ISO strings in UTC, soonest first. */
  nextRuns: Date[]
  /** Whether the expression had a seconds field (6 parts). */
  hasSeconds: boolean
}

export interface CronProblem {
  valid: false
  message: string
}

export interface CronAnalyzeOptions extends CronOptions {
  /** How many upcoming runs to list. Default 10, at most 100. */
  count?: number
  /** Count from this moment. Default: now. */
  from?: Date
}

/** Ready-made schedules for a "common examples" list. */
export const CRON_PRESETS: readonly { expression: string; label: string }[] = [
  { expression: '* * * * *', label: 'Every minute' },
  { expression: '*/5 * * * *', label: 'Every 5 minutes' },
  { expression: '0 * * * *', label: 'Every hour' },
  { expression: '0 0 * * *', label: 'Every day at midnight' },
  { expression: '0 9 * * 1-5', label: 'Weekdays at 9:00' },
  { expression: '0 0 * * 0', label: 'Every Sunday at midnight' },
  { expression: '0 0 1 * *', label: 'First day of every month' },
  { expression: '0 0 1 1 *', label: 'Every January 1st' },
]

/** Turns the parser's technical message into one a student can act on. */
function friendlyMessage(raw: string): string {
  if (/at least 5 parts|only \d+ part|too many/i.test(raw)) {
    return 'A cron expression has 5 parts: minute, hour, day of month, month, day of week (6 if it starts with seconds).'
  }
  const range = /Constraint error, got value (\S+) expected range (\S+)/i.exec(raw)
  if (range)
    return `${range[1]} is out of range here: use a value from ${(range[2] ?? '').replace('-', ' to ')}.`
  return raw.replace(/^(Validation error|Error), ?/i, '').replace(/^Invalid cron expression: ?/i, '')
}

/** Describes a cron expression in words and lists its next runs, or says what is wrong with it. */
export async function analyzeCron(
  expression: string,
  options: CronAnalyzeOptions = {},
): Promise<CronAnalysis | CronProblem> {
  const { count = 10, from = new Date(), timeZone, use24HourTime = false } = options
  const text = expression.trim().replace(/\s+/g, ' ')
  if (text === '') return { valid: false, message: 'Type a cron expression, such as */15 * * * *.' }
  const [{ CronExpressionParser }, { default: cronstrue }] = await Promise.all([
    import('cron-parser'),
    import('cronstrue'),
  ])
  try {
    const parsed = CronExpressionParser.parse(text, {
      currentDate: from,
      ...(timeZone ? { tz: timeZone } : {}),
    })
    const description = cronstrue.toString(text, {
      use24HourTimeFormat: use24HourTime,
      throwExceptionOnParseError: true,
    })
    const wanted = Math.min(Math.max(Math.trunc(count), 1), 100)
    return {
      valid: true,
      description,
      nextRuns: parsed.take(wanted).map((date) => date.toDate()),
      hasSeconds: text.split(' ').length === 6,
    }
  } catch (cause) {
    return { valid: false, message: friendlyMessage(cause instanceof Error ? cause.message : String(cause)) }
  }
}

/** Like `analyzeCron` but throws a `ToolError` for a bad expression. */
export async function describeCron(expression: string, options: CronOptions = {}): Promise<string> {
  const result = await analyzeCron(expression, { ...options, count: 1 })
  if (!result.valid) throw new ToolError(result.message, 'cron-invalid')
  return result.description
}
