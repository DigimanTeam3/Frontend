import { currentUserId } from '@/mocks/utils'

// Bookmarks of the mock user (S05, S15), newest first. Kept in memory until the page reloads.
const favoriteIds: number[] = [1]

/** `isFavorite` as the server answers it: false without a valid token. */
export function isFavorite(request: Request, eventId: number) {
  return currentUserId(request) !== null && favoriteIds.includes(eventId)
}

export function listFavoriteIds() {
  return [...favoriteIds]
}

export function setFavorite(eventId: number, on: boolean) {
  const index = favoriteIds.indexOf(eventId)
  if (on && index === -1) favoriteIds.unshift(eventId)
  if (!on && index !== -1) favoriteIds.splice(index, 1)
}
