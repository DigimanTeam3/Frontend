import { MemberAvatar } from '@/features/companion/components/MemberAvatar'
import { ja } from '@/shared/i18n/ja'
import type { UserSummary } from '@/shared/types/companion'

// Usability test (11/29, second round): who the matched person is could not be seen (a photo,
// what they like). The photo and the self-introduction of a member, under the seats of the
// ticket. Shown for the seat that was tapped.
export function MemberProfile({ user, seat }: { user: UserSummary; seat: string }) {
  const text = ja.companionDetail
  const bio = user.bio?.trim()
  return (
    <div className="mt-3 flex items-start gap-3 rounded-xl bg-app p-3">
      <MemberAvatar user={user} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="flex items-baseline gap-1.5">
          <span className="min-w-0 truncate font-bold">{user.nickname}</span>
          <span className="shrink-0 font-mono text-[11px] text-ink-muted">{seat}</span>
        </p>
        <p className="text-[13px] leading-[1.6] break-words whitespace-pre-line text-ink-muted">
          {bio || text.profileEmpty}
        </p>
      </div>
    </div>
  )
}
