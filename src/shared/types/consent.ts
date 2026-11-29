// Consents of the logged-in user (S19, S20). Spec: issue #124.

/** Visit stats consent. `agreed` is null until the user has answered once. */
export interface VisitStatsConsent {
  agreed: boolean | null
  /** ISO 8601 (+09:00) of the last answer, null while unanswered. */
  updatedAt: string | null
}

/** GET /me/consents */
export interface MyConsents {
  visitStats: VisitStatsConsent
}

/** PUT /me/consents/visit-stats request */
export interface VisitStatsConsentRequest {
  agreed: boolean
}

/** PUT /me/consents/visit-stats answer */
export interface VisitStatsConsentResult {
  agreed: boolean
  updatedAt: string
}
