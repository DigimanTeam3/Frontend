import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { queryKeys } from '@/shared/api/queryKeys'
import type {
  MyConsents,
  VisitStatsConsentRequest,
  VisitStatsConsentResult,
} from '@/shared/types/consent'

// Consents (S19, S20). Spec: issue #124.

export function useMyConsentsQuery() {
  return useQuery({
    queryKey: queryKeys.consents.mine(),
    queryFn: () => apiClient<MyConsents>('/me/consents'),
  })
}

export function saveVisitStatsConsent(agreed: boolean) {
  const body: VisitStatsConsentRequest = { agreed }
  return apiClient<VisitStatsConsentResult>('/me/consents/visit-stats', {
    method: 'PUT',
    body: JSON.stringify(body),
  })
}

export function useSaveVisitStatsConsentMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: saveVisitStatsConsent,
    onSuccess: (result) => {
      // S09 reads this right after S19 answers: it must not ask again.
      queryClient.setQueryData<MyConsents>(queryKeys.consents.mine(), (consents) => ({
        ...consents,
        visitStats: { agreed: result.agreed, updatedAt: result.updatedAt },
      }))
    },
  })
}
