import { Link } from 'react-router'
import { useCompanionsQuery } from '@/features/companion/api'
import { MemberAvatar } from '@/features/companion/components/MemberAvatar'
import { formatMeetAt } from '@/features/companion/formatMeetAt'
import chevronIcon from '@/features/events/assets/chevron.svg'
import { ja } from '@/shared/i18n/ja'

/** How many open posts are shown here; the rest are behind the heading link. */
const SHOWN = 2

// Usability test (11/29, second round): the companion posts were at the bottom of the page, under
// the description, and were missed. An event that has posts shows them here, right under the
// title.
// `count` is every post of the event, closed ones included, so it is not the number of open
// posts. 「募集中 N件」 is said only with the open posts in hand, and N is their number. While
// the list loads, when it cannot be read and when no post is open, the heading is the plain link
// to the list with `count`; with no open post a line says so.
export function CompanionPreview({ eventId, count }: { eventId: number; count: number }) {
  const t = ja.eventDetail
  const open = useCompanionsQuery(eventId, 'OPEN').data
  const posts = open?.items.slice(0, SHOWN) ?? []
  const recruiting = posts.length > 0

  return (
    <section className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-surface p-4">
      <Link to={`/events/${eventId}/companions`} className="flex items-center gap-1">
        <h2 className="flex-1 text-[15px]/[1.5] font-bold">
          {recruiting ? t.companionsOpen : t.companions}
        </h2>
        <span className="text-[13px]/[1.6] text-ink-muted">
          {t.companionCount(recruiting ? Math.max(open?.total ?? 0, posts.length) : count)}
        </span>
        <img src={chevronIcon} alt="" width={16} height={16} />
      </Link>
      {open && !recruiting && (
        <p className="text-[13px]/[1.6] text-ink-muted">{ja.companion.emptyOpen}</p>
      )}
      {recruiting && (
        <ul className="flex flex-col gap-2">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                to={`/companions/${post.id}`}
                className="flex items-center gap-2.5 rounded-xl bg-app px-3 py-2.5 transition-opacity duration-150 ease-out active:opacity-80"
              >
                <MemberAvatar user={post.author} size="sm" />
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
