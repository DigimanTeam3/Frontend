import { useParams } from 'react-router'
import { formatDayRange } from '@/shared/i18n/format'
import { ja } from '@/shared/i18n/ja'
import { State } from '@/shared/ui/State'
import { useEventReportQuery } from '@/features/partner-report/api'
import { ConversionFunnel } from '@/features/partner-report/components/ConversionFunnel'
import { DailyVisitsChart } from '@/features/partner-report/components/DailyVisitsChart'
import { MissionPhotoGrid } from '@/features/partner-report/components/MissionPhotoGrid'
import { MissionRates } from '@/features/partner-report/components/MissionRates'
import { ReportErrorState } from '@/features/partner-report/components/ReportErrorState'
import { ReportHeader } from '@/features/partner-report/components/ReportHeader'
import { SummaryCards } from '@/features/partner-report/components/SummaryCards'
import { rangeQuery, seoulToday, useRangeOption } from '@/features/partner-report/lib/period'

// S24: verified visit report of one event (/partner/events/:eventId).
export function EventReportScreen() {
  const copy = ja.partnerReport
  const eventId = Number(useParams().eventId)
  const [option, setOption] = useRangeOption()
  const query = useEventReportQuery(eventId, rangeQuery(option))
  const report = query.data

  const event = report?.event
  const header = (
    <ReportHeader
      // Before the event is known the title is the report name, so the label stays empty.
      kicker={event ? copy.reportTitle : ''}
      title={event ? (event.titleJa ?? event.title) : copy.reportTitle}
      meta={
        event && (
          <>
            <p>{event.venueNameJa ?? event.venueName}</p>
            <p>{copy.eventPeriod(formatDayRange(event.startDate, event.endDate))}</p>
          </>
        )
      }
      option={option}
      onOptionChange={setOption}
      period={report?.period}
      updating={query.isPlaceholderData}
    />
  )

  let body
  if (!Number.isInteger(eventId) || eventId <= 0) {
    body = <State kind="error" {...copy.errors.EVENT_NOT_FOUND} />
  } else if (query.isPending) {
    body = <State kind="loading" />
  } else if (query.isError) {
    body = (
      <ReportErrorState
        error={query.error}
        onRetry={() => void query.refetch()}
        onResetPeriod={() => setOption('all')}
      />
    )
  } else if (report && report.totals.impressions === 0 && report.totals.verifiedVisits === 0) {
    body = <State kind="empty" title={copy.empty.title} body={copy.empty.body} />
  } else if (report) {
    const { totals } = report
    body = (
      <div className={`flex flex-col gap-3 ${query.isPlaceholderData ? 'opacity-60' : ''}`}>
        <SummaryCards
          verifiedVisits={totals.verifiedVisits}
          missionCompletions={totals.missionCompletions}
          items={[
            { label: copy.totals.impressions, value: totals.impressions },
            { label: copy.totals.detailViews, value: totals.detailViews },
            { label: copy.totals.missionCompletions, value: totals.missionCompletions },
          ]}
        />
        <DailyVisitsChart daily={report.daily} today={seoulToday()} />
        <ConversionFunnel counts={totals} />
        <MissionRates
          missions={report.missions}
          verifiedVisits={totals.verifiedVisits}
          missionCompletions={totals.missionCompletions}
        />
        <MissionPhotoGrid photos={report.missionPhotos} />
        <p className="px-1 pt-1 text-[11px] leading-normal text-ink-faint">{copy.privacy}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5 px-gutter pt-[calc(env(safe-area-inset-top)+20px)] pb-[calc(env(safe-area-inset-bottom)+32px)]">
      {header}
      {body}
    </div>
  )
}
