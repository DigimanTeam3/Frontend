import { useSearchParams } from 'react-router'

// Period buttons of the partner reports. The choice lives in the address (?range=7d) so a
// report can be shared or reloaded as it is.

export const RANGE_OPTIONS = ['all', '7d', 'today'] as const
export type RangeOption = (typeof RANGE_OPTIONS)[number]

/** Query of the report APIs: empty for the whole period (the server picks it). */
export type RangeQuery = { from?: string; to?: string }

const DAY_MS = 24 * 60 * 60 * 1000
const SEOUL_OFFSET_MS = 9 * 60 * 60 * 1000

/** A day in Seoul as `YYYY-MM-DD`, `daysAgo` days before today. */
function seoulDay(daysAgo = 0, now = Date.now()) {
  return new Date(now + SEOUL_OFFSET_MS - daysAgo * DAY_MS).toISOString().slice(0, 10)
}

/** Today in Seoul as `YYYY-MM-DD`. */
export function seoulToday(now = Date.now()) {
  return seoulDay(0, now)
}

export function rangeQuery(option: RangeOption, now = Date.now()): RangeQuery {
  if (option === 'all') return {}
  const today = seoulDay(0, now)
  return { from: option === '7d' ? seoulDay(6, now) : today, to: today }
}

export function toSearchParams(query: RangeQuery) {
  const params = new URLSearchParams()
  if (query.from) params.set('from', query.from)
  if (query.to) params.set('to', query.to)
  return params
}

/** The chosen period button and a setter that keeps the rest of the address. */
export function useRangeOption() {
  const [searchParams, setSearchParams] = useSearchParams()
  const value = searchParams.get('range')
  const option: RangeOption = RANGE_OPTIONS.includes(value as RangeOption)
    ? (value as RangeOption)
    : 'all'
  const setOption = (next: RangeOption) =>
    setSearchParams(
      (params) => {
        if (next === 'all') params.delete('range')
        else params.set('range', next)
        return params
      },
      { replace: true },
    )
  return [option, setOption] as const
}

/** "11/29" from `YYYY-MM-DD` (chart axis). */
export function shortDay(day: string) {
  const [, month, date] = day.split('-').map(Number)
  return `${month}/${date}`
}
