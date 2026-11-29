import { MemberAvatar } from '@/features/companion/components/MemberAvatar'
import { ja } from '@/shared/i18n/ja'
import type { CompanionPostDetail } from '@/shared/types/companion'

const text = ja.companionDetail

export interface RequestListProps {
  post: CompanionPostDetail
  busy: boolean
  onAccept: (requestId: number) => void
  onReject: (requestId: number) => void
}

/** Author view: people who asked to join, with accept / decline. */
export function RequestList({ post, busy, onAccept, onReject }: RequestListProps) {
  const isOpen = post.status === 'OPEN'
  // Declined people stay in the list but are not counted.
  const activeCount = post.requests.filter((request) => request.status !== 'REJECTED').length
  return (
    <section>
      <h2 className="font-bold">
        {text.requestsTitle} {activeCount > 0 && activeCount}
      </h2>
      <p className="mt-1 text-xs text-ink-muted">{text.ownerNote}</p>
      {post.requests.length === 0 ? (
        <p className="mt-4 text-sm text-ink-muted">{text.requestsEmpty}</p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2">
          {post.requests.map((request) => (
            <li
              key={request.id}
              className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-3"
            >
              <div className="flex items-center gap-3">
                <MemberAvatar user={request.user} size="sm" />
                <span className="min-w-0 flex-1 truncate font-bold">{request.user.nickname}</span>
                {request.status === 'REJECTED' ? (
                  <span className="text-xs text-ink-muted">{text.requestRejected}</span>
                ) : !isOpen ? (
                  <span className="text-xs text-ink-muted">{ja.companion.status[post.status]}</span>
                ) : (
                  <span className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => onReject(request.id)}
                      className="rounded-lg border border-line px-3 py-2 text-sm disabled:opacity-50"
                    >
                      {text.reject}
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => onAccept(request.id)}
                      className="rounded-[10px] bg-primary px-3 py-2 text-sm font-bold text-white disabled:opacity-40"
                    >
                      {text.accept}
                    </button>
                  </span>
                )}
              </div>
              {/* Who is asking, before the answer: the self-introduction where the server shares it. */}
              {request.user.bio?.trim() && (
                <p className="text-[13px] leading-[1.6] break-words whitespace-pre-line text-ink-muted">
                  {request.user.bio.trim()}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
