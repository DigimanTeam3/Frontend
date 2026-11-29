import { useState } from 'react'
import { ja } from '@/shared/i18n/ja'
import { shortDay } from '@/features/partner-report/lib/period'
import {
  formatNumber,
  formatReportCount,
  formatReportDay,
} from '@/features/partner-report/lib/numbers'
import type { ReportDay } from '@/features/partner-report/types'

export interface DailyVisitsChartProps {
  daily: ReportDay[]
  /** `YYYY-MM-DD` of today in Seoul: its bar is still counting. */
  today: string
}

const CHART_HEIGHT = 148

/** A round number at or above `max` for the top grid line (e.g. 64 → 80). */
function niceCeil(max: number) {
  if (max <= 5) return 5
  const step = 10 ** Math.floor(Math.log10(max))
  const ceil = [1, 2, 2.5, 5, 10].map((n) => n * step).find((n) => n >= max) ?? max
  return ceil
}

// Verified visits per day as bars. One series, so no legend: the title names it.
// Tap, hover or focus a bar to read that day; otherwise the busiest day is shown.
export function DailyVisitsChart({ daily, today }: DailyVisitsChartProps) {
  const copy = ja.partnerReport.daily
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const max = Math.max(...daily.map((day) => day.verifiedVisits), 0)
  const top = niceCeil(max)
  const peak = daily.reduce<ReportDay | null>(
    (best, day) => (!best || day.verifiedVisits > best.verifiedVisits ? day : best),
    null,
  )
  const shown = daily.find((day) => day.date === selectedDate) ?? peak
  // Every label fits up to 8 days; beyond that only the first, middle and last.
  const labelAll = daily.length <= 8
  const labelIndexes = new Set([0, Math.floor((daily.length - 1) / 2), daily.length - 1])

  return (
    <section className="flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-4">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-[15px] font-bold text-ink">{copy.title}</h2>
      </div>

      {shown && (
        <div aria-live="polite" className="flex min-h-[42px] flex-col gap-0.5">
          <p className="flex items-center gap-1.5 text-sm font-bold text-ink">
            {!selectedDate && daily.length > 1 && (
              <span className="rounded-full bg-gate-soft px-1.5 py-px text-[10px] text-gate-ink">
                {copy.peak}
              </span>
            )}
            {shown.date === today && (
              <span className="rounded-full bg-surface-2 px-1.5 py-px text-[10px] text-ink-muted">
                {copy.today}
              </span>
            )}
            {copy.selected(formatReportDay(shown.date), formatReportCount(shown.verifiedVisits))}
          </p>
          <p className="text-xs text-ink-muted">
            {copy.detail(formatNumber(shown.impressions), formatNumber(shown.detailViews))}
          </p>
        </div>
      )}

      <div className="flex gap-2">
        {/* Y axis: top value and zero. */}
        <div
          aria-hidden="true"
          className="flex flex-col justify-between pb-5 text-right font-mono text-[10px] leading-none text-ink-faint"
          style={{ height: CHART_HEIGHT + 20 }}
        >
          <span>{formatNumber(top)}</span>
          <span>{formatNumber(Math.round(top / 2))}</span>
          <span>0</span>
        </div>

        <div className="relative min-w-0 flex-1">
          {/* Grid lines at top, middle and zero. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 flex flex-col justify-between"
            style={{ height: CHART_HEIGHT }}
          >
            <span className="border-t border-dashed border-line" />
            <span className="border-t border-dashed border-line" />
            <span className="border-t border-ink/30" />
          </div>

          <ul
            className="relative flex items-end justify-center gap-[2px]"
            style={{ height: CHART_HEIGHT + 20 }}
            onMouseLeave={() => setSelectedDate(null)}
          >
            {daily.map((day, index) => {
              const height = top > 0 ? (day.verifiedVisits / top) * CHART_HEIGHT : 0
              const isShown = shown?.date === day.date
              const isToday = day.date === today
              return (
                <li key={day.date} className="flex h-full max-w-12 min-w-0 flex-1 flex-col">
                  <button
                    type="button"
                    aria-label={copy.bar(
                      formatReportDay(day.date),
                      formatReportCount(day.verifiedVisits),
                    )}
                    aria-pressed={selectedDate === day.date}
                    onMouseEnter={() => setSelectedDate(day.date)}
                    onFocus={() => setSelectedDate(day.date)}
                    onClick={() => setSelectedDate(day.date)}
                    className="group flex flex-1 flex-col justify-end rounded-t-[4px] outline-offset-2"
                    style={{ maxHeight: CHART_HEIGHT }}
                  >
                    <span
                      className={`block w-full rounded-t-[4px] transition-colors duration-150 ease-out ${
                        isShown ? 'bg-ink' : isToday ? 'bg-gate' : 'bg-gate-ink'
                      }`}
                      // A day with visits always shows at least a sliver.
                      style={{ height: day.verifiedVisits > 0 ? Math.max(height, 3) : 0 }}
                    />
                  </button>
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 h-3.5 overflow-visible text-center font-mono text-[10px] leading-none whitespace-nowrap ${
                      isShown ? 'font-semibold text-ink' : 'text-ink-faint'
                    }`}
                  >
                    {(labelAll || labelIndexes.has(index)) && shortDay(day.date)}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
