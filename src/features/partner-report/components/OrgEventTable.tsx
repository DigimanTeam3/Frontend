import { Link } from 'react-router'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { formatNumber, formatRate, rate } from '@/features/partner-report/lib/numbers'
import type { RangeOption } from '@/features/partner-report/lib/period'
import type { OrgEventRow } from '@/features/partner-report/types'

export interface OrgEventTableProps {
  rows: OrgEventRow[]
  /** Period button to keep when opening an event's report. */
  option: RangeOption
}

// Per-event comparison. Wide, so it scrolls sideways on a phone with the event name kept in view.
export function OrgEventTable({ rows, option }: OrgEventTableProps) {
  const copy = ja.partnerReport
  const maxVisits = Math.max(...rows.map((row) => row.verifiedVisits), 1)
  const columns = [
    { key: 'impressions', label: copy.totals.impressions },
    { key: 'detailViews', label: copy.totals.detailViews },
    { key: 'missionCompletions', label: copy.totals.missionCompletions },
    { key: 'jaGuideViews', label: copy.totals.jaGuideViews },
    { key: 'conciergeRecommendations', label: copy.totals.conciergeRecommendations },
  ] as const

  return (
    <section className="flex flex-col gap-3 rounded-[18px] border border-line bg-surface py-4">
      <h2 className="px-4 text-[15px] font-bold text-ink">{copy.org.tableTitle}</h2>
      {rows.length === 0 ? (
        <p className="px-4 text-[13px] text-ink-muted">{copy.org.empty}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-max min-w-full border-collapse text-left">
            <caption className="sr-only">{copy.org.tableCaption}</caption>
            <thead>
              <tr className="text-[11px] text-ink-muted">
                <th scope="col" className="sticky left-0 z-[1] bg-surface py-2 pr-3 pl-4 font-bold">
                  {copy.org.event}
                </th>
                <th scope="col" className="px-3 py-2 font-bold">
                  {copy.totals.verifiedVisits}
                </th>
                <th scope="col" className="px-3 py-2 text-right font-bold">
                  {copy.org.verifyRate}
                </th>
                {columns.map((column) => (
                  <th key={column.key} scope="col" className="px-3 py-2 text-right font-bold">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const search = option === 'all' ? '' : `?range=${option}`
                return (
                  <tr key={row.event.id} className="border-t border-line">
                    <th
                      scope="row"
                      className="sticky left-0 z-[1] w-[132px] max-w-[132px] bg-surface py-3 pr-3 pl-4 align-top font-normal"
                    >
                      <Link
                        to={`${paths.partnerEvent(row.event.id)}${search}`}
                        className="line-clamp-2 text-[13px] leading-snug font-bold text-ink underline decoration-line underline-offset-4"
                      >
                        {row.event.titleJa ?? row.event.title}
                      </Link>
                    </th>
                    <td className="min-w-[120px] px-3 py-3 align-top">
                      <span className="font-mono text-sm font-semibold text-ink">
                        {formatNumber(row.verifiedVisits)}
                      </span>
                      <span className="mt-1.5 block h-1.5 w-full rounded-[4px] bg-surface-2">
                        <span
                          className="block h-full rounded-[4px] bg-gate-ink"
                          style={{ width: `${(row.verifiedVisits / maxVisits) * 100}%` }}
                        />
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right align-top font-mono text-[13px] text-ink">
                      {formatRate(rate(row.verifiedVisits, row.detailViews))}
                    </td>
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className="px-3 py-3 text-right align-top font-mono text-[13px] text-ink"
                      >
                        {formatNumber(row[column.key])}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
