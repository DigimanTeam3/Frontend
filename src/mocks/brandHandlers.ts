import { http, HttpResponse } from 'msw/http'
import { findBrand } from '@/mocks/data/brands'
import { errorResponse, mockDelay, mockErrorFor } from '@/mocks/utils'

// Brand page (S21). Error screens: /brands/9001 (network), /brands/9002 (500), /brands/999 (404).
export const brandHandlers = [
  http.get('/api/brands/:brandId', async ({ params, request }) => {
    await mockDelay()
    const brandId = Number(params.brandId)
    const mockError = mockErrorFor(brandId)
    if (mockError) return mockError
    const brand = findBrand(brandId, request)
    return brand
      ? HttpResponse.json(brand)
      : errorResponse(404, 'BRAND_NOT_FOUND', `Brand ${brandId} not found`)
  }),
]
