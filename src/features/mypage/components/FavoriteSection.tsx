import { useState } from 'react'
import { Link } from 'react-router'
import { useMyFavoritesQuery, useSetFavoriteMutation } from '@/features/mypage/api'
import { SectionError } from '@/features/mypage/components/SectionError'
import { SectionHead } from '@/features/mypage/components/SectionHead'
import { SectionLoading } from '@/features/mypage/components/SectionLoading'
import { ja } from '@/shared/i18n/ja'
import { eventStatus, preferJa } from '@/shared/lib/eventText'
import { formatDateRange } from '@/shared/lib/formatDate'
import { paths } from '@/shared/lib/paths'
import type { EventListItem } from '@/shared/types/event'

const STATUS_STYLE = {
  upcoming: 'border border-line bg-surface text-ink-muted',
  ongoing: 'bg-warn-soft text-warn',
  ended: 'bg-line text-ink-faint',
} as const

// My bookmarked events (issue #117). Ended events stay, with the 終了 tag. A tap opens S05.
// Each row can be taken out here; the last one taken out can be put back with one tap.
export function FavoriteSection() {
  const copy = ja.myPage.bookmarks
  const { data, isPending, isError, refetch } = useMyFavoritesQuery()
  const { mutate: setFavorite } = useSetFavoriteMutation()
  // The event that was just taken out (offered back), and whether the last change failed.
  const [removed, setRemoved] = useState<EventListItem | null>(null)
  const [failed, setFailed] = useState(false)

  const remove = (event: EventListItem) => {
    setFailed(false)
    setRemoved(event)
    setFavorite(
      { event, on: false },
      {
        onError: () => {
          // It is back in the list: nothing to undo.
          setRemoved(null)
          setFailed(true)
        },
      },
    )
  }

  const putBack = (event: EventListItem) => {
    setFailed(false)
    setRemoved(null)
    setFavorite({ event, on: true }, { onError: () => setFailed(true) })
  }

  return (
    <section className="flex flex-col gap-4">
      <SectionHead
        title={copy.title}
        trailing={
          data &&
          data.total > 0 && (
            <span className="text-[13px] leading-[1.6] text-ink-muted">{data.total}</span>
          )
        }
      />
      {isPending && (
        <SectionLoading>
          <div className="flex flex-col gap-3">
            {[0, 1].map((item) => (
              <div key={item} className="h-12 rounded-md bg-ink/5" />
            ))}
          </div>
        </SectionLoading>
      )}
      {isError && !data && <SectionError onRetry={() => void refetch()} />}
      {removed && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-[10px] bg-ink/5 py-1 pr-1 pl-3 text-[13px] leading-[1.6] text-ink"
        >
          <span
            lang={removed.titleJa === null ? 'ko' : undefined}
            className="min-w-0 flex-1 break-words"
          >
            {copy.removed(preferJa(removed.titleJa, removed.title))}
          </span>
          <button
            type="button"
            onClick={() => putBack(removed)}
            className="shrink-0 px-2 py-2 font-bold text-gate-ink underline underline-offset-4"
          >
            {copy.undo}
          </button>
        </p>
      )}
      {failed && (
        <p
          role="alert"
          className="rounded-[10px] bg-danger/10 px-3 py-2.5 text-[13px] leading-[1.6] text-danger"
        >
          {copy.changeFailed}
        </p>
      )}
      {data && data.items.length === 0 && (
        <div className="flex flex-col items-center gap-1 rounded-[14px] border border-dashed border-line px-4 py-8 text-center">
          <p className="text-[15px] leading-normal font-bold text-ink">{copy.empty.title}</p>
          <p className="text-[13px] leading-[1.6] text-ink-muted">{copy.empty.body}</p>
        </div>
      )}
      {data && data.items.length > 0 && (
        <ul className="flex flex-col gap-1">
          {data.items.map((event) => {
            const status = eventStatus(event.startDate, event.endDate)
            const title = preferJa(event.titleJa, event.title)
            return (
              <li key={event.id} className="flex items-center gap-1">
                <Link
                  to={paths.eventDetail(event.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-lg py-1.5"
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span
                      lang={event.titleJa === null ? 'ko' : undefined}
                      className="text-sm leading-normal font-bold break-words text-ink"
                    >
                      {title}
                    </span>
                    <span className="text-xs leading-normal text-ink-muted">
                      {formatDateRange(event.startDate, event.endDate)}
                    </span>
                    <span
                      lang={event.venueNameJa === null ? 'ko' : undefined}
                      className="text-xs leading-normal break-words text-ink-muted"
                    >
                      {preferJa(event.venueNameJa, event.venueName)}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 rounded-md px-2 py-[3px] text-xs leading-normal font-bold ${STATUS_STYLE[status]}`}
                  >
                    {ja.eventDetail.status[status]}
                  </span>
                </Link>
                <button
                  type="button"
                  aria-label={copy.removeLabel(title)}
                  onClick={() => remove(event)}
                  className="-mr-2 shrink-0 px-2 py-2.5 text-[13px] leading-normal font-bold text-ink-muted"
                >
                  {copy.remove}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
