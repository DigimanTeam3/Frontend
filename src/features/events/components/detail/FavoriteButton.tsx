import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useFavoriteMutation } from '@/features/events/api'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { useAuthStore } from '@/shared/stores/authStore'
import { Toast } from '@/shared/ui/Toast'

// Above the fixed bottom bar of S05 (EventDetailCta, about 110px high).
const TOAST_OFFSET = 128

export interface FavoriteButtonProps {
  eventId: number
  /** From the event detail; follows the tap at once (optimistic update). */
  isFavorite: boolean
  className: string
}

// S05 top right: puts the event into my bookmarks (S15) and takes it out. Signed out, a tap goes
// to login and comes back to this event.
export function FavoriteButton({ eventId, isFavorite, className }: FavoriteButtonProps) {
  const t = ja.eventDetail
  const isLoggedIn = useAuthStore((state) => state.accessToken !== null)
  const navigate = useNavigate()
  const favorite = useFavoriteMutation(eventId)
  const [toast, setToast] = useState<string | null>(null)

  const toggle = () => {
    if (!isLoggedIn) {
      navigate(`/login?redirect=${encodeURIComponent(paths.eventDetail(eventId))}`)
      return
    }
    // One change at a time, so a roll-back never undoes a newer tap.
    if (favorite.isPending) return
    const on = !isFavorite
    favorite.mutate(on, { onError: () => setToast(on ? t.bookmarkFailed : t.unbookmarkFailed) })
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={t.bookmark}
        aria-pressed={isLoggedIn && isFavorite}
        className={className}
      >
        <svg
          viewBox="0 0 20 20"
          width={20}
          height={20}
          fill={isLoggedIn && isFavorite ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-ink"
        >
          <path d="M5.833 3.333h8.334c.46 0 .833.373.833.834v12.5L10 13.333l-5 3.334v-12.5c0-.461.373-.834.833-.834z" />
        </svg>
      </button>
      <Toast message={toast} onDismiss={() => setToast(null)} offset={TOAST_OFFSET} icon={false} />
    </>
  )
}
