import { formatDay, formatDayRange } from '@/shared/i18n/format'
import { ja } from '@/shared/i18n/ja'

const numberFormatter = new Intl.NumberFormat('ja-JP')
const rateFormatter = new Intl.NumberFormat('ja-JP', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

/** 「14,820」 */
export function formatNumber(value: number) {
  return numberFormatter.format(value)
}

/** 「14,820件」 */
export function formatReportCount(value: number) {
  return ja.partnerReport.count(formatNumber(value))
}

/** Share of `part` in `whole`, or null when `whole` is 0 (shown as 「—」). */
export function rate(part: number, whole: number) {
  return whole > 0 ? part / whole : null
}

/** 「20.0%」, or 「—」 for no rate. */
export function formatRate(value: number | null) {
  return value === null ? ja.partnerReport.noRate : rateFormatter.format(value)
}

/** `YYYY-MM-DD` (Seoul) as the noon of that day, so formatting never slips to another date. */
function dayToIso(day: string) {
  return `${day}T12:00:00+09:00`
}

/** 「11月28日（土）」 */
export function formatReportDay(day: string) {
  return formatDay(dayToIso(day))
}

/** 「11月23日（月）〜11月29日（日）」 */
export function formatReportPeriod(period: { from: string; to: string }) {
  return formatDayRange(dayToIso(period.from), dayToIso(period.to))
}
