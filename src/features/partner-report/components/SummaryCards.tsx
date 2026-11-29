import { ja } from '@/shared/i18n/ja'
import { formatNumber, formatRate, rate } from '@/features/partner-report/lib/numbers'

export interface SummaryItem {
  label: string
  value: number
}

export interface SummaryCardsProps {
  verifiedVisits: number
  missionCompletions: number
  /** Smaller counts under the big number, two or three per row. */
  items: SummaryItem[]
}

// Big verified-visit number (the point of the report) and the other counts below it.
export function SummaryCards({ verifiedVisits, missionCompletions, items }: SummaryCardsProps) {
  const copy = ja.partnerReport.hero
  return (
    <section className="flex flex-col gap-2">
      <div className="relative overflow-hidden rounded-[18px] bg-ink px-5 py-5 text-white">
        {/* Ticket punch holes on the edges (decoration). */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 -left-2.5 size-5 -translate-y-1/2 rounded-full bg-app"
        />
        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-2.5 size-5 -translate-y-1/2 rounded-full bg-app"
        />
        <p className="flex items-center gap-1.5 text-[13px] font-bold text-gate">
          <PinMark />
          {copy.label}
        </p>
        <p className="mt-1 flex items-baseline gap-1 font-mono">
          <span className="text-[44px] leading-none font-semibold tracking-[0.01em]">
            {formatNumber(verifiedVisits)}
          </span>
          <span className="text-sm text-white/70">{ja.partnerReport.countUnit}</span>
        </p>
        <p className="mt-2.5 text-xs leading-normal text-white/70">{copy.body}</p>
        <p className="mt-1 text-xs leading-normal font-bold text-white">
          {copy.missionLine(formatRate(rate(missionCompletions, verifiedVisits)))}
        </p>
      </div>

      <dl className={`grid gap-2 ${items.length % 3 === 0 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col-reverse justify-end gap-1 rounded-[14px] border border-line bg-surface px-3 py-3"
          >
            <dt className="text-[11px] leading-snug text-ink-muted">{item.label}</dt>
            <dd className="font-mono text-lg leading-none font-semibold text-ink">
              {formatNumber(item.value)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function PinMark() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="m9 10 2 2 4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
