import { ApiError, parseRetryAfter } from '@/shared/api/errors'
import { isPartnerDemo } from '@/shared/api/partnerDemo'
import { queryClient } from '@/shared/api/queryClient'
import { queryKeys } from '@/shared/api/queryKeys'
import {
  isPartnerLoginExpired,
  usePartnerAuthStore,
  type PartnerLoginEnd,
} from '@/shared/stores/partnerAuthStore'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

/** Ends the partner login and drops the partner data cached for it. The app user's login stays. */
export function logoutPartner(endedBy: PartnerLoginEnd) {
  usePartnerAuthStore.getState().logout(endedBy)
  queryClient.removeQueries({ queryKey: queryKeys.partner.all })
}

/**
 * apiClient for the partner web (/api/partner/*): sends the partner token, never the app user's.
 * Same errors as apiClient (ApiError, or fetch's TypeError when the server is not reached).
 */
export async function partnerApiClient<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { accessToken: token, expiresAt } = usePartnerAuthStore.getState()
  if (token && isPartnerLoginExpired(expiresAt)) {
    logoutPartner('expired')
    throw new ApiError(401, JSON.stringify({ code: 'UNAUTHORIZED', message: 'login expired' }))
  }
  // Guest view (S22 「ゲストで見る」): sample numbers in the app, nothing goes to the server.
  if (isPartnerDemo(token)) {
    const { answerPartnerDemo } = await import('@/shared/api/partnerDemoData')
    return answerPartnerDemo<T>(path, init)
  }

  const headers = new Headers(init.headers)
  if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${BASE_URL}${path}`, { ...init, headers })
  if (!response.ok) {
    // Our token was rejected: RequirePartnerAuth then sends the screen to /admin/login.
    // Skip if the partner has logged in again with a new token in the meantime.
    if (response.status === 401 && token && usePartnerAuthStore.getState().accessToken === token) {
      logoutPartner('expired')
    }
    throw new ApiError(
      response.status,
      await response.text(),
      parseRetryAfter(response.headers.get('Retry-After')),
    )
  }
  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}
