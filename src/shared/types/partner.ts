// Partner web (S22–S26): pages for event organizers. Shapes follow issue #127.

/** business: pop-ups and brands. organization: ward offices and tourism bodies (they also get S25). */
export type PartnerKind = 'business' | 'organization'

export interface Partner {
  id: number
  name: string
  kind: PartnerKind
}

/** POST /api/partner/auth/login */
export interface PartnerLoginRequest {
  email: string
  password: string
}

export interface PartnerLoginResponse {
  accessToken: string
  /** ISO 8601. The saved partner login is dropped after this time. */
  expiresAt: string
  partner: Partner
}

/** Product the event runs on (the plans of S26). */
export type PartnerPlan = 'brand_mission' | 'verified_visit' | 'promotion'

/** One row of GET /api/partner/events. */
export interface PartnerEvent {
  id: number
  title: string
  titleJa: string | null
  venueName: string
  venueNameJa: string | null
  startDate: string
  endDate: string
  /** Visits that passed the GPS arrival check (counts only). */
  verifiedVisits: number
  plan: PartnerPlan | null
}
