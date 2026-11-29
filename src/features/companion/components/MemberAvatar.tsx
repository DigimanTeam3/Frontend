import { useState } from 'react'
import { InitialAvatar } from '@/features/companion/components/InitialAvatar'
import type { UserSummary } from '@/shared/types/companion'

export interface MemberAvatarProps {
  user: UserSummary
  size?: 'sm' | 'md'
}

/**
 * How a user looks on the companion screens: the emoji picked on My Page, else the profile photo
 * where it loads, else the initial (the same order as on My Page).
 */
export function MemberAvatar({ user, size = 'md' }: MemberAvatarProps) {
  // Remembers the URL that failed, so the initial shows instead of a broken picture.
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const emoji = user.avatarEmoji?.trim()
  if (emoji) {
    return (
      <span
        aria-hidden
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-exhibit-soft leading-none ${
          size === 'sm' ? 'size-7 text-base' : 'size-10 text-2xl'
        }`}
      >
        {emoji}
      </span>
    )
  }
  const photo = user.pictureUrl && user.pictureUrl !== failedUrl ? user.pictureUrl : null
  if (!photo) return <InitialAvatar name={user.nickname} size={size} />
  return (
    <img
      src={photo}
      alt=""
      onError={() => setFailedUrl(photo)}
      className={`shrink-0 rounded-full object-cover ${size === 'sm' ? 'size-7' : 'size-10'}`}
    />
  )
}
