import { useState } from 'react'
import { Link } from 'react-router'
import { useAllMyBadgesQuery } from '@/features/mypage/api'
import { SectionHead } from '@/features/mypage/components/SectionHead'
import { SectionError } from '@/features/mypage/components/SectionError'
import { SectionLoading } from '@/features/mypage/components/SectionLoading'
import { ja } from '@/shared/i18n/ja'
import { formatDate } from '@/shared/lib/formatDate'
import { paths } from '@/shared/lib/paths'
import { BadgeSticker } from '@/shared/ui/BadgeSticker'

// The badges I earned, as a row of stamps that scrolls inside itself, ending in a dashed "?".
// A tap on a stamp shows under the row where and when it was earned.
export function BadgeSection() {
  const { badges: copy } = ja.myPage
  const { data, isPending, isError, refetch } = useAllMyBadgesQuery()
  const [pickedId, setPickedId] = useState<number | null>(null)
  const picked = data?.items.find((badge) => badge.id === pickedId)
  // In the order they were earned.
  const badges = data?.items.toSorted(
    (a, b) => a.acquiredAt.localeCompare(b.acquiredAt) || a.id - b.id,
  )

  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        title={copy.title}
        // TODO(api): the Figma shows "4 / 12"; the API has no total number of badges, so only the
        // earned count is shown.
        trailing={
          data && (
            <span className="font-mono text-[11px] leading-[1.4] font-medium tracking-[0.08em] text-ink-faint">
              {copy.count(data.total)}
            </span>
          )
        }
      />
      {isPending && (
        <SectionLoading>
          <div className="flex gap-3">
            {[0, 1, 2].map((item) => (
              <div key={item} className="size-[72px] shrink-0 rounded-full bg-ink/5" />
            ))}
          </div>
        </SectionLoading>
      )}
      {isError && <SectionError onRetry={() => void refetch()} />}
      {badges && (
        <div className="flex flex-col gap-3">
          {/* Stretched over the page padding (the layout's gutter token, or the 16px of the
              layout that has no token yet), so the row scrolls up to the screen edge. It is a
              scroll area: focusable so the keyboard can scroll it. */}
          <ul
            aria-label={copy.listLabel}
            tabIndex={0}
            className="-mx-[var(--spacing-gutter,16px)] -my-1.5 flex [scrollbar-width:none] gap-3 overflow-x-auto px-[var(--spacing-gutter,16px)] py-1.5"
          >
            {badges.map((badge) => (
              <li key={badge.id} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={badge.id === pickedId}
                  aria-label={
                    badge.event
                      ? copy.name[badge.badgeType](badge.event.titleJa ?? badge.event.title)
                      : copy.nameOnly[badge.badgeType]
                  }
                  onClick={() => setPickedId(badge.id === pickedId ? null : badge.id)}
                  className={`block w-[72px] shrink-0 rounded-full outline-offset-2 outline-gate ${
                    badge.id === pickedId ? 'outline-2' : 'focus-visible:outline-2'
                  }`}
                >
                  <BadgeSticker kind={badge.badgeType} />
                </button>
              </li>
            ))}
            <li className="shrink-0">
              <span
                role="img"
                aria-label={copy.placeholder}
                className="flex size-[72px] shrink-0 items-center justify-center rounded-full border-2 border-dashed border-line bg-ink/5 font-mincho text-xl leading-[1.3] font-extrabold text-ink-faint"
              >
                {copy.placeholderMark}
              </span>
            </li>
          </ul>
          {badges.length === 0 && (
            <p className="text-[13px] leading-[1.6] text-ink-muted">{copy.empty}</p>
          )}
          {picked && (
            <p
              role="status"
              className="flex flex-wrap items-baseline gap-x-2 rounded-[10px] bg-ink/5 px-3 py-2 text-[13px] leading-[1.6] text-ink"
            >
              <span
                lang={picked.event && picked.event.titleJa === null ? 'ko' : undefined}
                className="min-w-0 font-bold break-words"
              >
                {picked.event
                  ? (picked.event.titleJa ?? picked.event.title)
                  : copy.nameOnly[picked.badgeType]}
              </span>
              <span className="text-ink-muted">{copy.earnedOn(formatDate(picked.acquiredAt))}</span>
              {picked.event && (
                <Link
                  to={paths.eventDetail(picked.eventId)}
                  className="font-bold text-gate-ink underline underline-offset-4"
                >
                  {copy.toEvent}
                </Link>
              )}
            </p>
          )}
        </div>
      )}
    </section>
  )
}
