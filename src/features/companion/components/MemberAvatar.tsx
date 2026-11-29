import { useState } from 'react'
import { InitialAvatar } from '@/features/companion/components/InitialAvatar'
import type { UserSummary } from '@/shared/types/companion'

export interface MemberAvatarProps {
  user: UserSummary
  size?: 'sm' | 'md'
}

/** The profile photo where the server shares one and it loads; else the initial. */
export function MemberAvatar({ user, size = 'md' }: MemberAvatarProps) {
  // Remembers the URL that failed, so the initial shows instead of a broken picture.
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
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
