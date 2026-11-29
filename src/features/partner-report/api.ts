import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { partnerApiClient } from '@/shared/api/partnerClient'
import { queryKeys } from '@/shared/api/queryKeys'
import { toSearchParams, type RangeQuery } from '@/features/partner-report/lib/period'
import type { EventReport, OrgStats } from '@/features/partner-report/types'

// Partner report APIs (spec: issue #129). Both send the partner token (S22), not the app user's.
function partnerRequest<T>(path: string) {
  return partnerApiClient<T>(path)
}

function withQuery(path: string, range: RangeQuery) {
  const query = toSearchParams(range).toString()
  return query ? `${path}?${query}` : path
}

/** S24: one event's report for the chosen period. */
export function useEventReportQuery(eventId: number, range: RangeQuery) {
  return useQuery({
    queryKey: queryKeys.partner.report(eventId, range),
    queryFn: () =>
      partnerRequest<EventReport>(withQuery(`/partner/events/${eventId}/report`, range)),
    enabled: Number.isInteger(eventId) && eventId > 0,
    // Keep the last numbers on screen while another period of the same event loads.
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[2] === eventId ? previous : undefined,
  })
}

/** S25: totals and per-event numbers of the organization. */
export function useOrgStatsQuery(range: RangeQuery) {
  return useQuery({
    queryKey: queryKeys.partner.org(range),
    queryFn: () => partnerRequest<OrgStats>(withQuery('/partner/org/stats', range)),
    placeholderData: keepPreviousData,
  })
}
