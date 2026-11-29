import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { isApiError } from '@/shared/api/errors'
import { queryKeys } from '@/shared/api/queryKeys'
import { useAuthStore } from '@/shared/stores/authStore'
import type { BrandDetail } from '@/shared/types/brand'

export function getBrand(brandId: number) {
  return apiClient<BrandDetail>(`/brands/${brandId}`)
}

/** Brand page (S21). Pass null for an id that is not a number; nothing is fetched. */
export function useBrandQuery(brandId: number | null) {
  const signedIn = useAuthStore((state) => state.accessToken !== null)
  return useQuery({
    queryKey: queryKeys.brands.detail(brandId ?? 0, signedIn),
    queryFn: () => getBrand(brandId as number),
    enabled: brandId !== null,
  })
}

/** The brand is not there (404): show the not-found screen without retrying. */
export function isBrandNotFound(error: unknown) {
  return isApiError(error, 404)
}
