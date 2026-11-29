import type { ReactNode } from 'react'
import { ja } from '@/shared/i18n/ja'
import { RANGE_OPTIONS, type RangeOption } from '@/features/partner-report/lib/period'
import { formatReportPeriod } from '@/features/partner-report/lib/numbers'
import type { ReportPeriod } from '@/features/partner-report/types'

export interface ReportHeaderProps {
  /** Small label above the title, e.g. 「到着認証レポート」. */
  kicker: string
  title: string
  /** Lines under the title (venue, event dates). */
  meta?: ReactNode
  option: RangeOption
  onOptionChange: (option: RangeOption) => void
  /** Period the numbers cover (from the answer); hidden until the first answer. */
  period?: ReportPeriod
  /** True while another period loads and the old numbers stay on screen. */
  updating?: boolean
}

// Top of both partner reports: label, title and the period buttons.
export function ReportHeader({
  kicker,
  title,
  meta,
  option,
  onOptionChange,
  period,
  updating = false,
}: ReportHeaderProps) {
  const copy = ja.partnerReport
  return (
    <header className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-gate-ink">
          <span className="rounded-full bg-gate-soft px-2 py-0.5">{copy.badge}</span>
          {kicker}
        </p>
        <h1 className="text-[22px] leading-[1.35] font-bold text-ink">{title}</h1>
        {meta && <div className="text-[13px] leading-normal text-ink-muted">{meta}</div>}
      </div>

      <div className="flex flex-col gap-2">
        <div
          role="radiogroup"
          aria-label={copy.period.label}
          className="grid grid-cols-3 gap-1 rounded-[12px] bg-surface-2 p-1"
        >
          {RANGE_OPTIONS.map((value) => {
            const selected = value === option
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onOptionChange(value)}
                className={`h-9 rounded-[9px] text-[13px] font-bold transition-colors duration-150 ease-out ${
                  selected ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted active:bg-ink/5'
                }`}
              >
                {copy.period[value]}
              </button>
            )
          })}
        </div>
        <p className="flex min-h-5 items-center justify-between gap-2 text-xs text-ink-muted">
          <span>{period && `${copy.period.label}　${formatReportPeriod(period)}`}</span>
          {updating && (
            <span role="status" className="shrink-0 text-ink-faint">
              {copy.updating}
            </span>
          )}
        </p>
      </div>
    </header>
  )
}
