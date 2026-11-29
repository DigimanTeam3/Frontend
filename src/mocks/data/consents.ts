import type { VisitStatsConsent } from '@/shared/types/consent'

// Visit stats consent of the mock user (S19, S20). Starts unanswered, so the first check-in asks.
// Kept in memory until the page reloads.
let visitStats: VisitStatsConsent = { agreed: null, updatedAt: null }

export function getVisitStatsConsent(): VisitStatsConsent {
  return { ...visitStats }
}

export function setVisitStatsConsent(agreed: boolean, updatedAt: string) {
  visitStats = { agreed, updatedAt }
  return { agreed, updatedAt }
}
