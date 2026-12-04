import type { ZxcvbnFactory } from '@zxcvbn-ts/core'

/** Score from the zxcvbn estimator: 0 is guessed at once, 4 is very hard to guess. */
export type StrengthScore = 0 | 1 | 2 | 3 | 4

export type StrengthLabel = 'very weak' | 'weak' | 'fair' | 'strong' | 'very strong'

export interface PasswordStrength {
  score: StrengthScore
  label: StrengthLabel
  /** Estimated guesses needed, as a power of ten. */
  guessesLog10: number
  /** Rough entropy in bits, from the guess estimate. */
  entropyBits: number
  /** How long an attacker would need under four scenarios, in words ("3 hours"). */
  crackTimes: {
    /** Online attack that the site rate-limits (100 guesses an hour). */
    throttledOnline: string
    /** Online attack with no rate limit (10 guesses a second). */
    unthrottledOnline: string
    /** Stolen password database with a slow hash (10,000 guesses a second). */
    slowOffline: string
    /** Stolen password database with a fast hash (10 billion guesses a second). */
    fastOffline: string
  }
  /** One-line reason the password is weak, empty when there is nothing to flag. */
  warning: string
  /** Ways to improve it. */
  suggestions: string[]
}

export interface StrengthOptions {
  /** Words that must count as weak, such as the person's name or email. Spaces and `@ . _` split them into words. */
  userInputs?: readonly string[]
}

const LABELS: readonly StrengthLabel[] = ['very weak', 'weak', 'fair', 'strong', 'very strong']

let factory: Promise<ZxcvbnFactory> | undefined

/** Loads the estimator and its dictionaries once. They are large, so they are fetched on first use only. */
function loadEstimator(): Promise<ZxcvbnFactory> {
  factory ??= (async () => {
    const [core, common, english] = await Promise.all([
      import('@zxcvbn-ts/core'),
      import('@zxcvbn-ts/language-common'),
      import('@zxcvbn-ts/language-en'),
    ])
    return new core.ZxcvbnFactory({
      translations: english.translations,
      graphs: common.adjacencyGraphs,
      dictionary: { ...common.dictionary, ...english.dictionary },
    })
  })()
  return factory
}

/** Scores a password on the device. The password is never sent anywhere. */
export async function checkPasswordStrength(
  password: string,
  options: StrengthOptions = {},
): Promise<PasswordStrength> {
  const estimator = await loadEstimator()
  // "Ada Lovelace" and "ada@example.com" also count as the separate words people reuse in passwords.
  const userInputs = (options.userInputs ?? [])
    .flatMap((input) => [input, ...input.split(/[\s@._+-]+/)])
    .filter((word) => word.length > 1)
  const result = await estimator.checkAsync(password, userInputs)
  const times = result.crackTimes
  return {
    score: result.score,
    label: LABELS[result.score]!,
    guessesLog10: result.guessesLog10,
    entropyBits: Math.round(result.guessesLog10 * Math.log2(10) * 10) / 10,
    crackTimes: {
      throttledOnline: times.onlineThrottlingXPerHour.display,
      unthrottledOnline: times.onlineNoThrottlingXPerSecond.display,
      slowOffline: times.offlineSlowHashingXPerSecond.display,
      fastOffline: times.offlineFastHashingXPerSecond.display,
    },
    warning: result.feedback.warning ?? '',
    suggestions: [...result.feedback.suggestions],
  }
}
