import { Link } from 'react-router'
import { useMyFavoritesQuery } from '@/features/mypage/api'
import { SectionError } from '@/features/mypage/components/SectionError'
import { SectionHead } from '@/features/mypage/components/SectionHead'
import { SectionLoading } from '@/features/mypage/components/SectionLoading'
import { ja } from '@/shared/i18n/ja'
import { eventStatus, preferJa } from '@/shared/lib/eventText'
import { formatDateRange } from '@/shared/lib/formatDate'
import { paths } from '@/shared/lib/paths'

const STATUS_STYLE = {
  upcoming: 'border border-line bg-surface text-ink-muted',
  ongoing: 'bg-warn-soft text-warn',
  ended: 'bg-line text-ink-faint',
} as const

// My bookmarked events (issue #117). Ended events stay, with the 終了 tag. A tap opens S05.
export function FavoriteSection() {
  const copy = ja.myPage.bookmarks
  const { data, isPending, isError, refetch } = useMyFavoritesQuery()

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
            return (
              <li key={event.id}>
                <Link
                  to={paths.eventDetail(event.id)}
                  className="flex items-center gap-3 rounded-lg py-1.5"
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span
                      lang={event.titleJa === null ? 'ko' : undefined}
                      className="text-sm leading-normal font-bold break-words text-ink"
                    >
                      {preferJa(event.titleJa, event.title)}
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
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
