import { useMutation } from '@tanstack/react-query'
import { ApiError, parseRetryAfter } from '@/shared/api/errors'
import type { PartnerInquiryBody, PartnerInquiryResponse } from '@/shared/types/partnerInquiry'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

// S26: send a partner inquiry (no login). Spec: issue #131.
// Plain fetch, not apiClient: the inquiry needs no token, so the app user's token is not sent,
// and an error here does not end the app login.
export async function sendPartnerInquiry(body: PartnerInquiryBody) {
  const response = await fetch(`${BASE_URL}/partner/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new ApiError(
      response.status,
      await response.text(),
      parseRetryAfter(response.headers.get('Retry-After')),
    )
  }
  return (await response.json()) as PartnerInquiryResponse
}

export function useSendPartnerInquiryMutation() {
  return useMutation({ mutationFn: sendPartnerInquiry })
}
