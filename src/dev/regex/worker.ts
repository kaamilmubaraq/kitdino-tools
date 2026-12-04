import { expose } from 'comlink'
import { replaceRegex, testRegex } from './index'

/** Runs the regex engine off the main thread, so a runaway pattern can be stopped by ending the worker. */
expose({ testRegex, replaceRegex })
