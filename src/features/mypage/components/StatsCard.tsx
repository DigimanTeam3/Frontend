import { ja } from '@/shared/i18n/ja'
import type { MySummary } from '@/shared/types/me'

/** What a count of the stats card leads to. */
export type StatsTarget = 'participations' | 'cards' | 'companions'

export interface StatsCardProps {
  summary: MySummary
  /** A count was tapped: the screen shows the list behind it. */
  onPick: (target: StatsTarget) => void
}

// Three counts in equal columns (Figma: S15 stats): verified events, finished events and
// companion groups (posts I wrote and posts I joined, the same number as the menu row). Each
// count is a button to the list behind it.
export function StatsCard({ summary, onPick }: StatsCardProps) {
  const { stats: copy } = ja.myPage
  const items: { target: StatsTarget; label: string; count: number }[] = [
    { target: 'participations', label: copy.verified, count: summary.verifiedEventCount },
    { target: 'cards', label: copy.complete, count: summary.completeBadgeCount },
    { target: 'companions', label: copy.companion, count: summary.companionCount },
  ]

  return (
    <ul className="grid grid-cols-3 rounded-[14px] border border-line bg-surface">
      {items.map((item) => (
        <li key={item.target} className="flex">
          {/* The label comes first for screen readers ("participated 3"); the number is drawn
              above it. */}
          <button
            type="button"
            aria-label={copy.jump(item.label, item.count)}
            onClick={() => onPick(item.target)}
            className="flex flex-1 flex-col-reverse items-center gap-0.5 rounded-[14px] py-3.5"
          >
            <span className="text-xs leading-normal text-ink-muted">{item.label}</span>
            <span className="font-mono text-lg leading-[1.2] font-semibold tracking-[0.02em] text-ink">
              {item.count}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
