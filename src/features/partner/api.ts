import { useMutation } from '@tanstack/react-query'
import { partnerApiClient } from '@/shared/api/partnerClient'
import type { PartnerLoginRequest, PartnerLoginResponse } from '@/shared/types/partner'

// Partner web (S22). Spec: issue #127.

export function loginAsPartner(request: PartnerLoginRequest) {
  return partnerApiClient<PartnerLoginResponse>('/partner/auth/login', {
    method: 'POST',
    body: JSON.stringify(request),
  })
}

export function usePartnerLoginMutation() {
  return useMutation({ mutationFn: loginAsPartner })
}
