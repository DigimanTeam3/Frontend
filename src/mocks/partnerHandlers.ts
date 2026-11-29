import { http, HttpResponse } from 'msw/http'
import {
  MOCK_PARTNER_PASSWORD,
  mockPartnerAccounts,
  mockPartnerEvents,
  mockPartnerToken,
} from '@/mocks/data/partner'
import { errorResponse, mockDelay, rateLimitedResponse, unauthorizedResponse } from '@/mocks/utils'
import type { Page } from '@/shared/types/page'
import type {
  PartnerEvent,
  PartnerLoginRequest,
  PartnerLoginResponse,
} from '@/shared/types/partner'

// Partner web (S22, S23), in the shapes of issue #127.

const TOKEN_LIFETIME_MS = 12 * 60 * 60 * 1000
const JST_OFFSET_MS = 9 * 60 * 60 * 1000
// Five wrong logins in a row lock the form for 30 seconds (to try the 429 countdown).
const MAX_FAILED_LOGINS = 5
const LOCK_SECONDS = 30

let failedLogins = 0
let lockedUntil = 0

function toJstIso(date: Date) {
  return `${new Date(date.getTime() + JST_OFFSET_MS).toISOString().slice(0, 19)}+09:00`
}

/** Mock partner account of a request, or undefined without a valid partner token. */
export function currentPartnerAccount(request: Request) {
  const header = request.headers.get('Authorization')
  return mockPartnerAccounts.find(
    (account) => header === `Bearer ${mockPartnerToken(account.partner.id)}`,
  )
}

/** Partner id of a request, or null without a valid partner token (for S24–S25 mocks). */
export function currentPartnerId(request: Request): number | null {
  return currentPartnerAccount(request)?.partner.id ?? null
}

function positiveInt(value: string | null, fallback: number) {
  const number = Number(value)
  return Number.isInteger(number) && number > 0 ? number : fallback
}

export const partnerHandlers = [
  http.post('/api/partner/auth/login', async ({ request }) => {
    await mockDelay()
    const now = Date.now()
    if (now < lockedUntil) return rateLimitedResponse(Math.ceil((lockedUntil - now) / 1000))

    const body = (await request.json().catch(() => null)) as Partial<PartnerLoginRequest> | null
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
    const password = typeof body?.password === 'string' ? body.password : ''
    if (!email) return errorResponse(400, 'VALIDATION_ERROR', 'email: Field required', 'email')
    if (!password) {
      return errorResponse(400, 'VALIDATION_ERROR', 'password: Field required', 'password')
    }

    const account = mockPartnerAccounts.find((a) => a.email === email)
    if (!account || password !== MOCK_PARTNER_PASSWORD) {
      failedLogins += 1
      if (failedLogins >= MAX_FAILED_LOGINS) {
        failedLogins = 0
        lockedUntil = now + LOCK_SECONDS * 1000
        return rateLimitedResponse(LOCK_SECONDS)
      }
      return errorResponse(401, 'INVALID_CREDENTIALS', 'email or password is wrong')
    }

    failedLogins = 0
    const response: PartnerLoginResponse = {
      accessToken: mockPartnerToken(account.partner.id),
      expiresAt: toJstIso(new Date(now + TOKEN_LIFETIME_MS)),
      partner: account.partner,
    }
    return HttpResponse.json(response)
  }),

  http.get('/api/partner/events', async ({ request }) => {
    await mockDelay()
    const account = currentPartnerAccount(request)
    if (!account) return unauthorizedResponse()
    if (account.events === null) return errorResponse(500, 'INTERNAL_ERROR', 'Mock server error')

    const params = new URL(request.url).searchParams
    const page = positiveInt(params.get('page'), 1)
    const size = Math.min(100, positiveInt(params.get('size'), 20))
    const events = mockPartnerEvents(account)
    const body: Page<PartnerEvent> = {
      items: events.slice((page - 1) * size, page * size),
      page,
      size,
      total: events.length,
    }
    return HttpResponse.json(body)
  }),
]
