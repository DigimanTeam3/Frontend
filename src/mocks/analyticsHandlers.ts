import { http, HttpResponse } from 'msw'
import { errorResponse } from '@/mocks/utils'
import type { AnalyticsBatchRequest, AnalyticsEvent } from '@/shared/types/analytics'

// C12 impression and click records (issue #133): checks the shape and answers 202 with no body.

const TYPES: AnalyticsEvent['type'][] = ['impression', 'click']
const SCREENS: AnalyticsEvent['screen'][] = ['home', 'map', 'concierge', 'detail']
const MAX_EVENTS = 50

function isRecord(value: unknown): value is AnalyticsEvent {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return (
    TYPES.includes(item.type as AnalyticsEvent['type']) &&
    Number.isInteger(item.eventId) &&
    (item.eventId as number) > 0 &&
    SCREENS.includes(item.screen as AnalyticsEvent['screen']) &&
    typeof item.at === 'string' &&
    !Number.isNaN(Date.parse(item.at))
  )
}

export const analyticsHandlers = [
  http.post('/api/analytics/events', async ({ request }) => {
    const body = (await request.json().catch(() => null)) as Partial<AnalyticsBatchRequest> | null
    const events = body?.events
    if (!Array.isArray(events) || events.length === 0 || events.length > MAX_EVENTS) {
      return errorResponse(
        400,
        'VALIDATION_ERROR',
        `events must have 1 to ${MAX_EVENTS} items`,
        'events',
      )
    }
    if (!events.every(isRecord)) {
      return errorResponse(400, 'VALIDATION_ERROR', 'events has an invalid item', 'events')
    }
    return new HttpResponse(null, { status: 202 })
  }),
]
