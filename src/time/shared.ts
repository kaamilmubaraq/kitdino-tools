/** Helpers shared by the clock tools. */

/** "1:05:09" for an hour or more, "05:09" below. `showTenths` adds ".7" for stopwatches. Negative values count as 0. */
export const formatClock = (ms: number, options: { showTenths?: boolean } = {}): string => {
  const total = Math.max(0, ms)
  const seconds = Math.floor(total / 1000)
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const pad = (n: number) => String(n).padStart(2, '0')
  const clock =
    hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds % 60)}` : `${pad(minutes)}:${pad(seconds % 60)}`
  return options.showTenths ? `${clock}.${Math.floor((total % 1000) / 100)}` : clock
}
