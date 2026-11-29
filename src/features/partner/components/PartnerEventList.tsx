import { Link } from 'react-router'
import { partnerEventStatus, type PartnerEventStatus } from '@/features/partner/lib/eventStatus'
import { ja } from '@/shared/i18n/ja'
import { formatCount, formatDayRange } from '@/shared/i18n/format'
import { paths } from '@/shared/lib/paths'
import type { PartnerEvent, PartnerPlan } from '@/shared/types/partner'
import { ChevronRightIcon } from '@/shared/ui/icons/ChevronRightIcon'

const t = ja.partner.events

// Wide screens: one table-like row per event. Phones: the same cells stacked as a card,
// with the visit count on the right.
const ROW_GRID =
  'grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1.5 md:grid-cols-[minmax(0,2.2fr)_minmax(0,1.9fr)_88px_minmax(0,1.1fr)_104px_16px] md:items-center md:gap-y-0'

const STATUS_STYLE: Record<PartnerEventStatus, string> = {
  ongoing: 'bg-gate-soft text-gate-ink',
  upcoming: 'bg-exhibit-soft text-exhibit',
  ended: 'bg-surface-2 text-ink-muted',
}

function planLabel(plan: PartnerPlan | null) {
  // Same names as the plans page (S26).
  return plan ? ja.partnerApply.plans[plan].name : t.plans.none
}

// S23 rows. A row opens the visit report of that event (S24).
// `now` is when the list was loaded: the status of each row is judged at that time.
export function PartnerEventList({ events, now }: { events: PartnerEvent[]; now: number }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-surface">
      <div
        aria-hidden="true"
        className={`${ROW_GRID} hidden border-b border-line bg-surface-2/60 px-5 py-2.5 text-[12px] font-bold text-ink-muted md:grid`}
      >
        <span>{t.columns.event}</span>
        <span>{t.columns.period}</span>
        <span>{t.columns.status}</span>
        <span>{t.columns.plan}</span>
        <span className="text-right">{t.columns.visits}</span>
        <span />
      </div>
      <ul className="divide-y divide-line">
        {events.map((event) => {
          const status = partnerEventStatus(event, now)
          const title = event.titleJa ?? event.title
          const venue = event.venueNameJa ?? event.venueName
          return (
            <li key={event.id}>
              <Link
                to={paths.partnerEvent(event.id)}
                className={`${ROW_GRID} px-4 py-4 transition-colors duration-150 hover:bg-app focus-visible:bg-app md:px-5`}
              >
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span
                    lang={event.titleJa ? undefined : 'ko'}
                    className="truncate text-[15px] font-bold"
                  >
                    {title}
                  </span>
                  <span
                    lang={event.venueNameJa ? undefined : 'ko'}
                    className="truncate text-[12px] text-ink-muted"
                  >
                    {venue}
                  </span>
                </span>
                <span className="text-[13px] text-ink-muted md:text-ink">
                  {formatDayRange(event.startDate, event.endDate)}
                </span>
                {/* Phones: status and plan share one line. Wide screens: each in its column. */}
                <span className="flex flex-wrap items-center gap-2 md:contents">
                  <span
                    className={`w-fit rounded-full px-2.5 py-0.5 text-[12px] font-bold ${STATUS_STYLE[status]}`}
                  >
                    {t.status[status]}
                  </span>
                  <span className="truncate text-[12px] text-ink-muted md:text-[13px] md:text-ink">
                    {planLabel(event.plan)}
                  </span>
                </span>
                <span className="flex flex-col items-end justify-center max-md:col-start-2 max-md:row-span-3 max-md:row-start-1">
                  <span className="text-[11px] font-bold text-ink-muted md:hidden">
                    {t.columns.visits}
                  </span>
                  <span className="font-mono text-lg font-semibold tabular-nums md:text-base">
                    {formatCount(event.verifiedVisits)}
                  </span>
                </span>
                <ChevronRightIcon className="hidden size-4 text-ink-faint md:block" />
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
