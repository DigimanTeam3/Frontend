import { ja } from '@/shared/i18n/ja'
import { State } from '@/shared/ui/State'
import { useOrgStatsQuery } from '@/features/partner-report/api'
import { ConversionFunnel } from '@/features/partner-report/components/ConversionFunnel'
import { OrgEventTable } from '@/features/partner-report/components/OrgEventTable'
import { ReportErrorState } from '@/features/partner-report/components/ReportErrorState'
import { ReportHeader } from '@/features/partner-report/components/ReportHeader'
import { SummaryCards } from '@/features/partner-report/components/SummaryCards'
import { rangeQuery, useRangeOption } from '@/features/partner-report/lib/period'

// S25: totals of every event of an organization and a per-event comparison (/partner/org).
export function OrgStatsScreen() {
  const copy = ja.partnerReport
  const [option, setOption] = useRangeOption()
  const query = useOrgStatsQuery(rangeQuery(option))
  const stats = query.data

  let body
  if (query.isPending) {
    body = <State kind="loading" />
  } else if (query.isError) {
    body = (
      <ReportErrorState
        error={query.error}
        forbiddenKey="ORG_FORBIDDEN"
        onRetry={() => void query.refetch()}
        onResetPeriod={() => setOption('all')}
      />
    )
  } else if (stats && stats.totals.impressions === 0 && stats.totals.verifiedVisits === 0) {
    body = <State kind="empty" title={copy.empty.title} body={copy.empty.body} />
  } else if (stats) {
    const { totals } = stats
    body = (
      <div className={`flex flex-col gap-3 ${query.isPlaceholderData ? 'opacity-60' : ''}`}>
        <SummaryCards
          verifiedVisits={totals.verifiedVisits}
          missionCompletions={totals.missionCompletions}
          items={[
            { label: copy.totals.eventCount, value: totals.eventCount },
            { label: copy.totals.impressions, value: totals.impressions },
            { label: copy.totals.detailViews, value: totals.detailViews },
            { label: copy.totals.missionCompletions, value: totals.missionCompletions },
            { label: copy.totals.jaGuideViews, value: totals.jaGuideViews },
            {
              label: copy.totals.conciergeRecommendations,
              value: totals.conciergeRecommendations,
            },
          ]}
        />
        <OrgEventTable rows={stats.events} option={option} />
        <ConversionFunnel counts={totals} />
        <p className="px-1 pt-1 text-[11px] leading-normal text-ink-faint">{copy.privacy}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5 px-gutter pt-[calc(env(safe-area-inset-top)+20px)] pb-[calc(env(safe-area-inset-bottom)+32px)]">
      <ReportHeader
        kicker={copy.orgTitle}
        title={stats?.organization.nameJa ?? copy.orgTitle}
        option={option}
        onOptionChange={setOption}
        period={stats?.period}
        updating={query.isPlaceholderData}
      />
      {body}
    </div>
  )
}
