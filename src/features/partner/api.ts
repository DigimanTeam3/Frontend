import { useMutation, useQuery } from '@tanstack/react-query'
import { partnerApiClient } from '@/shared/api/partnerClient'
import { queryKeys } from '@/shared/api/queryKeys'
import type { Page } from '@/shared/types/page'
import type {
  PartnerEvent,
  PartnerLoginRequest,
  PartnerLoginResponse,
} from '@/shared/types/partner'

// Partner web (S22, S23). Spec: issue #127.

export function loginAsPartner(request: PartnerLoginRequest) {
  return partnerApiClient<PartnerLoginResponse>('/partner/auth/login', {
    method: 'POST',
    body: JSON.stringify(request),
  })
}

export function usePartnerLoginMutation() {
  return useMutation({ mutationFn: loginAsPartner })
}

/** Partners have few events, so the list comes in one page. */
const EVENT_PAGE_SIZE = 100

export function fetchPartnerEvents() {
  return partnerApiClient<Page<PartnerEvent>>(`/partner/events?size=${EVENT_PAGE_SIZE}`)
}

export function usePartnerEventsQuery() {
  return useQuery({
    queryKey: queryKeys.partner.events(),
    queryFn: fetchPartnerEvents,
    select: (data) => data.items,
  })
}
