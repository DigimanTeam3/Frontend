import { http, HttpResponse } from 'msw/http'
import { eventDetails, toEventSummary } from '@/mocks/data/events'
import { listFavoriteIds, setFavorite } from '@/mocks/data/favorites'
import { mypageForcedError } from '@/mocks/mypageMock'
import { currentUserId, errorResponse, mockDelay, unauthorizedResponse } from '@/mocks/utils'
import type { EventListItem, FavoriteResponse } from '@/shared/types/event'
import type { Page } from '@/shared/types/page'

// Bookmarks (S05 button, S15 section), in the shapes of the live backend. Both writes are safe to
// repeat. Test switches (mypageMock.ts): "favorites" fails the list, "favorite" fails the writes.

function positiveInt(value: string | null, fallback: number) {
  const number = Number(value)
  return Number.isInteger(number) && number > 0 ? number : fallback
}

function write(on: boolean) {
  return async ({ params, request }: { params: Record<string, unknown>; request: Request }) => {
    await mockDelay()
    if (currentUserId(request) === null) return unauthorizedResponse()
    const forced = mypageForcedError('favorite')
    if (forced) return forced
    const eventId = Number(params.eventId)
    if (!eventDetails.some((event) => event.id === eventId)) {
      return errorResponse(404, 'EVENT_NOT_FOUND', `Event ${eventId} not found`)
    }
    setFavorite(eventId, on)
    const body: FavoriteResponse = { eventId, isFavorite: on }
    return HttpResponse.json(body)
  }
}

export const favoriteHandlers = [
  http.post('/api/events/:eventId/favorite', write(true)),
  http.delete('/api/events/:eventId/favorite', write(false)),

  http.get('/api/me/favorites', async ({ request }) => {
    await mockDelay()
    if (currentUserId(request) === null) return unauthorizedResponse()
    const forced = mypageForcedError('favorites')
    if (forced) return forced
    const query = new URL(request.url).searchParams
    const page = positiveInt(query.get('page'), 1)
    const size = Math.min(100, positiveInt(query.get('size'), 20))
    const items: EventListItem[] = listFavoriteIds().flatMap((id) => {
      const event = eventDetails.find((item) => item.id === id)
      return event ? [{ ...toEventSummary(event), isFavorite: true }] : []
    })
    const body: Page<EventListItem> = {
      items: items.slice((page - 1) * size, page * size),
      page,
      size,
      total: items.length,
    }
    return HttpResponse.json(body)
  }),
]
