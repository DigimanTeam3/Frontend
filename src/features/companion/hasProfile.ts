import type { UserSummary } from '@/shared/types/companion'

/** True when the server shared something about this user beyond the name. */
export function hasProfile(user: UserSummary) {
  return Boolean(user.avatarEmoji) || Boolean(user.pictureUrl) || Boolean(user.bio?.trim())
}
