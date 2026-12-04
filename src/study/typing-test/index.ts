/** Typing speed scoring: words per minute and accuracy. The page runs the timer; this scores the result. */
import { ToolError } from '@kitdino/tools/shared/errors'

export interface TypingResult {
  /** Words per minute, counting every 5 characters as a word (the standard). */
  wpm: number
  /** Like `wpm`, but only characters that were right. */
  netWpm: number
  /** Percent of typed characters that matched the prompt, 0 to 100. */
  accuracy: number
  correctCharacters: number
  mistakes: number
}

/** Scores what was typed against the prompt, character by character from the start. */
export const scoreTyping = (prompt: string, typed: string, elapsedSeconds: number): TypingResult => {
  if (!(elapsedSeconds > 0))
    throw new ToolError('The test needs to run for more than 0 seconds.', 'typing-no-time')
  let correct = 0
  for (let i = 0; i < typed.length; i++) if (typed[i] === prompt[i]) correct++
  const minutes = elapsedSeconds / 60
  return {
    wpm: Math.round(typed.length / 5 / minutes),
    netWpm: Math.round(correct / 5 / minutes),
    accuracy: typed.length === 0 ? 0 : Math.round((correct / typed.length) * 1000) / 10,
    correctCharacters: correct,
    mistakes: typed.length - correct,
  }
}
