import { Link } from 'react-router'
import { useCompanionsQuery } from '@/features/companion/api'
import { InitialAvatar } from '@/features/companion/components/InitialAvatar'
import { formatMeetAt } from '@/features/companion/formatMeetAt'
import chevronIcon from '@/features/events/assets/chevron.svg'
import { ja } from '@/shared/i18n/ja'

/** How many open posts are shown here; the rest are behind the heading link. */
const SHOWN = 2

// Usability test (11/29, second round): the companion posts were at the bottom of the page, under
// the description, and were missed. An event that has posts shows them here, right under the
// title. The rows are left out while the list loads and when it cannot be read: the heading with
// the count still leads to the list.
export function CompanionPreview({ eventId, count }: { eventId: number; count: number }) {
  const t = ja.eventDetail
  const posts = useCompanionsQuery(eventId, 'OPEN').data?.items.slice(0, SHOWN) ?? []

  return (
    <section className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-surface p-4">
      <Link to={`/events/${eventId}/companions`} className="flex items-center gap-1">
        <h2 className="flex-1 text-[15px]/[1.5] font-bold">{t.companionsOpen}</h2>
        <span className="text-[13px]/[1.6] text-ink-muted">{t.companionCount(count)}</span>
        <img src={chevronIcon} alt="" width={16} height={16} />
      </Link>
      {posts.length > 0 && (
        <ul className="flex flex-col gap-2">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                to={`/companions/${post.id}`}
                className="flex items-center gap-2.5 rounded-xl bg-app px-3 py-2.5 transition-opacity duration-150 ease-out active:opacity-80"
              >
                <InitialAvatar name={post.author.nickname} size="sm" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm/[1.5] font-bold">{post.intro}</span>
                  <span className="truncate text-xs/[1.5] text-ink-muted">
                    {formatMeetAt(post.meetAt)} {ja.companion.meetSuffix} ・{' '}
                    {ja.companion.members(post.memberCount, post.capacity)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
