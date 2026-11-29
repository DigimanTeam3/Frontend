import { http, HttpResponse } from 'msw/http'
import { buildEventReport, buildOrgStats } from '@/mocks/data/partnerReport'
import { currentPartnerAccount } from '@/mocks/partnerHandlers'
import { errorResponse, mockDelay, mockErrorFor } from '@/mocks/utils'

// S24 / S25 partner reports (spec: issue #129). Both need the partner token of S22 (#127).

/** Event id that answers 403 (another partner's event). */
const MOCK_FORBIDDEN_EVENT_ID = 9003

const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function isDay(value: string) {
  return DAY_PATTERN.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`))
}

/** `from` / `to` of the query, or an error answer when they are wrong. */
function readRange(request: Request) {
  const params = new URL(request.url).searchParams
  const from = params.get('from')
  const to = params.get('to')
  if ([from, to].some((day) => day !== null && !isDay(day))) {
    return { error: errorResponse(400, 'INVALID_PARAMETER', 'from and to must be YYYY-MM-DD') }
  }
  if (from && to && from > to) {
    return { error: errorResponse(400, 'INVALID_PARAMETER', 'from must not be after to') }
  }
  return { range: { from, to } }
}

function partnerUnauthorized() {
  return errorResponse(401, 'UNAUTHORIZED', 'partner login required')
}

export const partnerReportHandlers = [
  http.get('/api/partner/events/:eventId/report', async ({ params, request }) => {
    await mockDelay()
    if (!currentPartnerAccount(request)) return partnerUnauthorized()
    const eventId = Number(params.eventId)
    const mockError = mockErrorFor(eventId)
    if (mockError) return mockError
    if (eventId === MOCK_FORBIDDEN_EVENT_ID) {
      return errorResponse(403, 'FORBIDDEN', 'not your event')
    }
    const { range, error } = readRange(request)
    if (error) return error
    const report = buildEventReport(eventId, range)
    return report
      ? HttpResponse.json(report)
      : errorResponse(404, 'EVENT_NOT_FOUND', `Event ${eventId} not found`)
  }),
  http.get('/api/partner/org/stats', async ({ request }) => {
    await mockDelay()
    const account = currentPartnerAccount(request)
    if (!account) return partnerUnauthorized()
    if (account.partner.kind !== 'organization') {
      return errorResponse(403, 'FORBIDDEN', 'not an organization account')
    }
    const { range, error } = readRange(request)
    if (error) return error
    return HttpResponse.json(buildOrgStats(range))
  }),
]
