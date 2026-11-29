import { http, HttpResponse } from 'msw'
import {
  INQUIRY_FIELDS,
  inquiryFieldError,
  isPartnerPlan,
  type InquiryField,
} from '@/features/partner-apply/validation'
import { errorResponse, mockDelay, rateLimitedResponse } from '@/mocks/utils'
import type { PartnerInquiryResponse } from '@/shared/types/partnerInquiry'

// S26 partner inquiry (issue #131). These emails answer with an error, to check each screen state.
export const MOCK_INQUIRY_EMAIL = {
  invalid: 'invalid@example.com', // 400 VALIDATION_ERROR on email
  rateLimited: 'limit@example.com', // 429 RATE_LIMITED, Retry-After: 30
  server: 'server@example.com', // 500 INTERNAL_ERROR
  network: 'network@example.com', // network error
} as const

let nextInquiryNumber = 42

const asText = (value: unknown) => (typeof value === 'string' ? value : '')

function validationError(fields: InquiryField[]) {
  return errorResponse(400, 'VALIDATION_ERROR', `${fields[0]}: invalid value`, fields[0], {
    errors: fields.map((field) => ({
      loc: ['body', field],
      msg: 'invalid value',
      type: 'value_error',
    })),
  })
}

export const partnerInquiryHandlers = [
  // No login needed: the Authorization header is not read.
  http.post('/api/partner/inquiries', async ({ request }) => {
    await mockDelay(700)
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
    const email = asText(body?.email).trim().toLowerCase()

    if (email === MOCK_INQUIRY_EMAIL.network) return HttpResponse.error()
    if (email === MOCK_INQUIRY_EMAIL.server) {
      return errorResponse(500, 'INTERNAL_ERROR', 'Mock server error')
    }
    if (email === MOCK_INQUIRY_EMAIL.rateLimited) return rateLimitedResponse(30)
    if (email === MOCK_INQUIRY_EMAIL.invalid) return validationError(['email'])

    const values = {
      organization: asText(body?.organization),
      contactName: asText(body?.contactName),
      email: asText(body?.email),
      plan: isPartnerPlan(body?.plan) ? body.plan : ('' as const),
      message: asText(body?.message),
    }
    const invalid = INQUIRY_FIELDS.filter((field) => inquiryFieldError(field, values))
    if (invalid.length > 0) return validationError(invalid)

    const response: PartnerInquiryResponse = {
      inquiryId: `INQ-20261129-${String(nextInquiryNumber++).padStart(4, '0')}`,
    }
    return HttpResponse.json(response, { status: 201 })
  }),
]
