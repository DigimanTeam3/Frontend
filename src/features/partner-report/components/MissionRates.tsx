import { ja } from '@/shared/i18n/ja'
import { formatRate, formatReportCount, rate } from '@/features/partner-report/lib/numbers'
import type { ReportMission } from '@/features/partner-report/types'

export interface MissionRatesProps {
  missions: ReportMission[]
  verifiedVisits: number
  missionCompletions: number
}

// Share of verified visitors who finished each mission, and every mission.
export function MissionRates({ missions, verifiedVisits, missionCompletions }: MissionRatesProps) {
  const copy = ja.partnerReport.missions
  const rows = [
    { key: 'all', label: copy.all, count: missionCompletions, strong: true },
    ...missions.map((mission) => ({
      key: String(mission.missionId),
      label: mission.titleJa,
      count: mission.completions,
      strong: false,
    })),
  ]

  return (
    <section className="flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-[15px] font-bold text-ink">{copy.title}</h2>
        <p className="text-xs leading-normal text-ink-muted">{copy.lead}</p>
      </div>
      {missions.length === 0 ? (
        <p className="text-[13px] text-ink-muted">{copy.none}</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {rows.map((row) => {
            const value = rate(row.count, verifiedVisits)
            return (
              <li key={row.key} className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className={`min-w-0 text-[13px] leading-snug ${row.strong ? 'font-bold text-ink' : 'text-ink'}`}
                  >
                    {row.label}
                  </span>
                  <span className="shrink-0 font-mono text-sm font-semibold text-ink">
                    {formatRate(value)}
                    <span className="ml-1.5 text-[11px] font-normal text-ink-muted">
                      {formatReportCount(row.count)}
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full rounded-[4px] bg-surface-2">
                  <div
                    className={`h-full rounded-[4px] ${row.strong ? 'bg-gate-ink' : 'bg-ink/60'}`}
                    style={{ width: `${Math.min(1, value ?? 0) * 100}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
