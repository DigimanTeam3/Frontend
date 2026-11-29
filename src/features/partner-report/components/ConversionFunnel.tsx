import { ja } from '@/shared/i18n/ja'
import { formatNumber, formatRate, rate } from '@/features/partner-report/lib/numbers'
import type { FunnelCounts } from '@/features/partner-report/types'

export interface ConversionFunnelProps {
  counts: FunnelCounts
}

// Impressions → detail views → verified visits, as bars on one scale (impressions = full width).
export function ConversionFunnel({ counts }: ConversionFunnelProps) {
  const copy = ja.partnerReport
  const steps = [
    { key: 'impressions', label: copy.totals.impressions, value: counts.impressions },
    { key: 'detailViews', label: copy.totals.detailViews, value: counts.detailViews },
    { key: 'verifiedVisits', label: copy.totals.verifiedVisits, value: counts.verifiedVisits },
  ] as const
  const widest = Math.max(counts.impressions, counts.detailViews, counts.verifiedVisits, 1)

  return (
    <section className="flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-[15px] font-bold text-ink">{copy.funnel.title}</h2>
        <p className="text-xs leading-normal text-ink-muted">{copy.funnel.lead}</p>
      </div>
      <ol className="flex flex-col">
        {steps.map((step, index) => {
          const next = steps[index + 1]
          const isLast = step.key === 'verifiedVisits'
          return (
            <li key={step.key} className="flex flex-col">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-bold text-ink">{step.label}</span>
                <span className="font-mono text-base font-semibold text-ink">
                  {formatNumber(step.value)}
                </span>
              </div>
              <div className="mt-1.5 h-3 w-full rounded-[4px] bg-surface-2">
                <div
                  className={`h-full rounded-[4px] ${isLast ? 'bg-gate-ink' : 'bg-ink/70'}`}
                  style={{
                    width: `${(step.value / widest) * 100}%`,
                    minWidth: step.value > 0 ? 4 : 0,
                  }}
                />
              </div>
              {next && (
                <p className="flex items-center gap-1.5 py-2 pl-1 font-mono text-[11px] font-semibold text-ink-muted">
                  <span aria-hidden="true">↓</span>
                  {copy.funnel.stepRate(formatRate(rate(next.value, step.value)))}
                </p>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
