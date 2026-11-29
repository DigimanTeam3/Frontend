import { Link } from 'react-router'
import { SectionError } from '@/features/mypage/components/SectionError'
import { SectionLoading } from '@/features/mypage/components/SectionLoading'
import { useNotificationsQuery } from '@/shared/api/notifications'
import { ja } from '@/shared/i18n/ja'
import { formatDate } from '@/shared/lib/formatDate'
import { paths } from '@/shared/lib/paths'

// The alerts LINE sent me (a new event matched a ticket), under the menu row that opens it,
// newest first. A LINE message that was missed can be opened again from here. Loads when it is
// first opened.
export function NotificationList() {
  const { notifications: copy } = ja.myPage
  const { data, isPending, isError, refetch } = useNotificationsQuery()

  return (
    <div className="border-b border-line px-1 py-3 pl-[38px]">
      {isPending && (
        <SectionLoading>
          <div className="flex flex-col gap-3">
            {[0, 1].map((item) => (
              <div key={item} className="h-10 rounded-md bg-ink/5" />
            ))}
          </div>
        </SectionLoading>
      )}
      {isError && <SectionError onRetry={() => void refetch()} />}
      {data && data.items.length === 0 && (
        <p className="text-[13px] leading-[1.6] text-ink-muted">{copy.empty}</p>
      )}
      {data && data.items.length > 0 && (
        <ul className="flex flex-col gap-1">
          {data.items.map((alert) => (
            <li key={alert.id}>
              <Link to={paths.notification(alert.id)} className="flex flex-col rounded-lg py-1.5">
                <span
                  lang={alert.event && alert.event.titleJa === null ? 'ko' : undefined}
                  className="text-sm leading-normal font-bold break-words text-ink"
                >
                  {alert.event ? (alert.event.titleJa ?? alert.event.title) : copy.eventGone}
                </span>
                <span className="text-xs leading-normal break-words text-ink-muted">
                  {alert.condition
                    ? copy.metaWithCondition(formatDate(alert.createdAt), alert.condition)
                    : copy.meta(formatDate(alert.createdAt))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
