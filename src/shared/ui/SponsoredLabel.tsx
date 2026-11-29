import { ja } from '@/shared/i18n/ja'

export interface SponsoredLabelProps {
  /** Placement only (margin, alignment). The label keeps its own size and colors. */
  className?: string
}

/**
 * 「PR」 mark for events a brand or organization runs (C11). Printed like a small inspection
 * stamp so it sits on any ticket paper; screen readers hear 「広告」.
 * Show it only when the event's `sponsored` is true.
 */
export function SponsoredLabel({ className }: SponsoredLabelProps) {
  const t = ja.sponsored

  return (
    <span
      className={`inline-flex h-4 shrink-0 items-center rounded-[3px] border border-ink-muted/70 bg-surface/60 px-1 font-mono text-[9px] leading-none font-bold tracking-[0.12em] whitespace-nowrap text-ink-muted ${className ?? ''}`}
    >
      <span aria-hidden="true">{t.mark}</span>
      <span className="sr-only">{t.spoken}</span>
    </span>
  )
}
