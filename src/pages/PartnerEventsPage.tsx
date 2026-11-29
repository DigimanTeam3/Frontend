import { usePartnerEventsQuery } from '@/features/partner/api'
import { PartnerEventList } from '@/features/partner/components/PartnerEventList'
import { PartnerEventSummary } from '@/features/partner/components/PartnerEventSummary'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { usePartnerAuthStore } from '@/shared/stores/partnerAuthStore'
import { State } from '@/shared/ui/State'

const t = ja.partner.events

// S23 partner event list (/partner): totals, then one row per event → S24 report.
export function PartnerEventsPage() {
  const partner = usePartnerAuthStore((state) => state.partner)
  const { data: events, dataUpdatedAt, isPending, isError, refetch } = usePartnerEventsQuery()

  return (
    <section className="flex flex-col gap-6 sm:gap-8">
      <header className="flex flex-col gap-1.5">
        <h1 className="text-[22px] font-bold sm:text-[26px]">{t.title}</h1>
        {partner && <p className="text-[13px] text-ink-muted">{t.lead(partner.name)}</p>}
      </header>

      {isPending ? (
        <EventListSkeleton />
      ) : isError ? (
        <State
          kind="error"
          title={t.error.title}
          body={t.error.body}
          onRetry={() => void refetch()}
          className="rounded-[14px] border border-line bg-surface"
        />
      ) : events.length === 0 ? (
        <State
          kind="empty"
          title={t.empty.title}
          body={t.empty.body}
          action={{ label: t.empty.action, to: paths.partnerApply() }}
          className="rounded-[14px] border border-line bg-surface"
        />
      ) : (
        <>
          <PartnerEventSummary events={events} now={dataUpdatedAt} />
          <PartnerEventList events={events} now={dataUpdatedAt} />
        </>
      )}
    </section>
  )
}

function EventListSkeleton() {
  return (
    <div role="status" className="flex flex-col gap-6 motion-safe:animate-pulse sm:gap-8">
      <span className="sr-only">{ja.common.loading}</span>
      <div aria-hidden="true" className="grid grid-cols-3 gap-2 sm:gap-4">
        {[0, 1, 2].map((tile) => (
          <div key={tile} className="h-[68px] rounded-[14px] bg-ink/5 sm:h-[92px]" />
        ))}
      </div>
      <div aria-hidden="true" className="flex flex-col gap-2">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="h-[76px] rounded-[14px] bg-ink/5" />
        ))}
      </div>
    </div>
  )
}
