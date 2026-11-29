import type { UserSummary } from '@/shared/types/companion'

/** True when the server shared something about this user beyond the name. */
export function hasProfile(user: UserSummary) {
  return Boolean(user.pictureUrl) || Boolean(user.avatarEmoji?.trim()) || Boolean(user.bio?.trim())
}
