import { http, HttpResponse } from 'msw/http'
import { getVisitStatsConsent, setVisitStatsConsent } from '@/mocks/data/consents'
import { nowIso } from '@/mocks/data/journey'
import { currentUserId, errorResponse, mockDelay, unauthorizedResponse } from '@/mocks/utils'
import type {
  MyConsents,
  VisitStatsConsentRequest,
  VisitStatsConsentResult,
} from '@/shared/types/consent'

// Consents (S19 before the first check-in, S20 settings). Shapes: issue #124.
//
// Test switches, kept in sessionStorage so they survive a reload:
//   key CONSENT_MOCK_KEY, JSON { "fail": ["get" | "put", ...], "network": true }
// "get" fails GET /me/consents (S09 then goes on without asking; S20 shows the error),
// "put" fails the save. "network" turns those failures into a network error instead of 500.
export const CONSENT_MOCK_KEY = 'digiman.mock.consents'

interface ConsentMockOptions {
  fail?: ('get' | 'put')[]
  network?: boolean
}

function forcedError(part: 'get' | 'put') {
  let options: ConsentMockOptions = {}
  try {
    const stored = sessionStorage.getItem(CONSENT_MOCK_KEY)
    if (stored) options = JSON.parse(stored) as ConsentMockOptions
  } catch {
    // Unreadable switches: answer normally.
  }
  if (!options.fail?.includes(part)) return null
  return options.network
    ? HttpResponse.error()
    : errorResponse(500, 'INTERNAL_ERROR', 'mock server error')
}

export const consentHandlers = [
  http.get('/api/me/consents', async ({ request }) => {
    await mockDelay()
    if (currentUserId(request) === null) return unauthorizedResponse()
    const forced = forcedError('get')
    if (forced) return forced
    const body: MyConsents = { visitStats: getVisitStatsConsent() }
    return HttpResponse.json(body)
  }),

  // Safe to repeat: the same value again only moves updatedAt.
  http.put('/api/me/consents/visit-stats', async ({ request }) => {
    await mockDelay()
    if (currentUserId(request) === null) return unauthorizedResponse()
    const forced = forcedError('put')
    if (forced) return forced
    const body = (await request
      .json()
      .catch(() => null)) as Partial<VisitStatsConsentRequest> | null
    if (typeof body?.agreed !== 'boolean') {
      return errorResponse(400, 'VALIDATION_ERROR', 'agreed must be a boolean', 'agreed')
    }
    const result: VisitStatsConsentResult = setVisitStatsConsent(body.agreed, nowIso())
    return HttpResponse.json(result)
  }),
]
