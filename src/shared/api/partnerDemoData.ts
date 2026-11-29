import { mockPartnerAccounts, mockPartnerEvents } from '@/mocks/data/partner'
import { buildEventReport, buildOrgStats } from '@/mocks/data/partnerReport'
import { ApiError } from '@/shared/api/errors'
import { PARTNER_DEMO_TOKEN } from '@/shared/api/partnerDemo'
import type { Page } from '@/shared/types/page'
import type { PartnerEvent, PartnerLoginResponse } from '@/shared/types/partner'

// Sample answers of the guest view (see partnerDemo.ts). Loaded only when the guest view is opened,
// so the sample numbers stay out of the first download.

const DEMO_ACCOUNT_EMAIL = 'city@mock.test'
const DEMO_LIFETIME_MS = 12 * 60 * 60 * 1000
/** Short wait, so the loading state shows as it does with a server. */
const DEMO_DELAY_MS = 250
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function demoAccount() {
  const account = mockPartnerAccounts.find((item) => item.email === DEMO_ACCOUNT_EMAIL)
  if (!account) throw new Error('guest account is missing')
  return account
}

/** Login of the guest view: the sample organization, so S25 opens too. */
export function partnerDemoSession(now = Date.now()): PartnerLoginResponse {
  return {
    accessToken: PARTNER_DEMO_TOKEN,
    expiresAt: new Date(now + DEMO_LIFETIME_MS).toISOString(),
    partner: demoAccount().partner,
  }
}

function fail(status: number, code: string, message: string): never {
  throw new ApiError(status, JSON.stringify({ code, message }))
}

function isDay(value: string) {
  return DAY_PATTERN.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`))
}

/** `from` / `to` of the query, checked like the API does (400 INVALID_PARAMETER). */
function readRange(params: URLSearchParams) {
  const from = params.get('from')
  const to = params.get('to')
  if ([from, to].some((day) => day !== null && !isDay(day))) {
    fail(400, 'INVALID_PARAMETER', 'from and to must be YYYY-MM-DD')
  }
  if (from && to && from > to) fail(400, 'INVALID_PARAMETER', 'from must not be after to')
  return { from, to }
}

function positiveInt(value: string | null, fallback: number) {
  const number = Number(value)
  return Number.isInteger(number) && number > 0 ? number : fallback
}

function answer(path: string, method: string): unknown {
  const url = new URL(path, 'https://demo.invalid')
  const params = url.searchParams
  if (method !== 'GET') fail(405, 'METHOD_NOT_ALLOWED', 'the guest view is read only')

  if (url.pathname === '/partner/events') {
    const page = positiveInt(params.get('page'), 1)
    const size = Math.min(100, positiveInt(params.get('size'), 20))
    const events = mockPartnerEvents(demoAccount())
    const body: Page<PartnerEvent> = {
      items: events.slice((page - 1) * size, page * size),
      page,
      size,
      total: events.length,
    }
    return body
  }

  const report = /^\/partner\/events\/(\d+)\/report$/.exec(url.pathname)
  if (report) {
    const eventId = Number(report[1])
    const body = buildEventReport(eventId, readRange(params))
    return body ?? fail(404, 'EVENT_NOT_FOUND', `Event ${eventId} not found`)
  }

  if (url.pathname === '/partner/org/stats') {
    const stats = buildOrgStats(readRange(params))
    // Same name as the header of the guest login.
    return { ...stats, organization: { ...stats.organization, nameJa: demoAccount().partner.name } }
  }

  return fail(404, 'NOT_FOUND', 'not in the guest view')
}

/** Answers a partner API call of the guest view from the sample numbers, without the network. */
export async function answerPartnerDemo<T>(path: string, init: RequestInit = {}): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS))
  return answer(path, (init.method ?? 'GET').toUpperCase()) as T
}
