import { useState } from 'react'
import { InitialAvatar } from '@/features/companion/components/InitialAvatar'
import type { UserSummary } from '@/shared/types/companion'
import { EmojiAvatar } from '@/shared/ui/EmojiAvatar'

export interface MemberAvatarProps {
  user: UserSummary
  size?: 'sm' | 'md'
}

/**
 * The emoji where the user chose one; else the profile photo where the server shares one and it
 * loads; else the initial.
 */
export function MemberAvatar({ user, size = 'md' }: MemberAvatarProps) {
  // Remembers the URL that failed, so the initial shows instead of a broken picture.
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const photo = user.pictureUrl && user.pictureUrl !== failedUrl ? user.pictureUrl : null
  if (user.avatarEmoji) {
    return (
      <EmojiAvatar
        emoji={user.avatarEmoji}
        className={size === 'sm' ? 'size-7 text-base' : 'size-10 text-2xl'}
      />
    )
  }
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
