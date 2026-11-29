import { useMutation } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import type { PartnerInquiryBody, PartnerInquiryResponse } from '@/shared/types/partnerInquiry'

// S26: send a partner inquiry (no login). Spec: issue #131.
export function sendPartnerInquiry(body: PartnerInquiryBody) {
  return apiClient<PartnerInquiryResponse>('/partner/inquiries', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function useSendPartnerInquiryMutation() {
  return useMutation({ mutationFn: sendPartnerInquiry })
}
