import { partnerEventStatus } from '@/features/partner/lib/eventStatus'
import { ja } from '@/shared/i18n/ja'
import { formatCount } from '@/shared/i18n/format'
import type { PartnerEvent } from '@/shared/types/partner'

const t = ja.partner.events.summary

// Totals above the S23 list: number of events, events running now, verified visits.
// `now` is when the list was loaded, so the counts match the rows.
export function PartnerEventSummary({ events, now }: { events: PartnerEvent[]; now: number }) {
  const ongoing = events.filter((event) => partnerEventStatus(event, now) === 'ongoing').length
  const visits = events.reduce((sum, event) => sum + event.verifiedVisits, 0)
  const tiles = [
    { label: t.events, value: formatCount(events.length) },
    { label: t.ongoing, value: formatCount(ongoing) },
    { label: t.visits, value: formatCount(visits), accent: true },
  ]

  return (
    <dl aria-label={t.label} className="grid grid-cols-3 gap-2 sm:gap-4">
      {tiles.map((tile) => (
        <div
          key={tile.label}
          className={`flex flex-col gap-1 rounded-[14px] border p-3 sm:p-5 ${
            tile.accent ? 'border-gate bg-gate-soft' : 'border-line bg-surface'
          }`}
        >
          <dt className="text-[11px] font-bold text-ink-muted sm:text-[13px]">{tile.label}</dt>
          <dd
            className={`font-mono text-lg leading-tight font-semibold tabular-nums sm:text-[28px] ${
              tile.accent ? 'text-gate-ink' : 'text-ink'
            }`}
          >
            {tile.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
