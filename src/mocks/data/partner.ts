import { eventDetails } from '@/mocks/data/events'
import type { Partner, PartnerEvent, PartnerPlan } from '@/shared/types/partner'

// Mock partner accounts (S22). Mock mode only: these are not accounts of any real server.
// - pop-up@mock.test: business, 3 events
// - city@mock.test: organization, 6 events
// - empty@mock.test: no events yet (empty state)
// - error@mock.test: the event list answers 500 (error state)
// Any other email, or another password, answers 401 INVALID_CREDENTIALS.
export const MOCK_PARTNER_PASSWORD = 'mock-partner'

interface MockPartnerAccount {
  email: string
  partner: Partner
  /** Event id → [verified visits, plan]. null: the event list fails with 500. */
  events: [eventId: number, verifiedVisits: number, plan: PartnerPlan | null][] | null
}

export const mockPartnerAccounts: MockPartnerAccount[] = [
  {
    email: 'pop-up@mock.test',
    partner: { id: 11, name: 'SEOUL POP-UP LAB', kind: 'business' },
    events: [
      [1, 1284, 'brand_mission'],
      [4, 96, 'verified_visit'],
      [3, 0, null],
    ],
  },
  {
    email: 'city@mock.test',
    partner: { id: 12, name: '鍾路区 観光課', kind: 'organization' },
    events: [
      [1, 1284, 'promotion'],
      [2, 312, 'promotion'],
      [5, 845, 'promotion'],
      [8, 530, 'brand_mission'],
      [10, 207, 'verified_visit'],
      [11, 1903, 'promotion'],
    ],
  },
  {
    email: 'empty@mock.test',
    partner: { id: 13, name: 'はじめての主催者', kind: 'business' },
    events: [],
  },
  {
    email: 'error@mock.test',
    partner: { id: 14, name: 'エラー確認用', kind: 'business' },
    events: null,
  },
]

/** Token of a mock partner login. Kept apart from the app user's mock token. */
export function mockPartnerToken(partnerId: number) {
  return `mock-partner-token-${partnerId}`
}

/** Events of one mock account, newest start first, in the shape of GET /api/partner/events. */
export function mockPartnerEvents(account: MockPartnerAccount): PartnerEvent[] {
  return (account.events ?? [])
    .flatMap(([eventId, verifiedVisits, plan]) => {
      const event = eventDetails.find((e) => e.id === eventId)
      if (!event) return []
      return [
        {
          id: event.id,
          title: event.title,
          titleJa: event.titleJa,
          venueName: event.venueName,
          venueNameJa: event.venueNameJa,
          startDate: event.startDate,
          endDate: event.endDate,
          verifiedVisits,
          plan,
        },
      ]
    })
    .sort((a, b) => Date.parse(b.startDate) - Date.parse(a.startDate))
}
