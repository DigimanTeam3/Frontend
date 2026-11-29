import { ja } from '@/shared/i18n/ja'
import { PARTNER_PLANS, type PartnerPlan } from '@/shared/types/partnerInquiry'

// Input rules of POST /partner/inquiries (issue #131). Shared with the mock.
export const INQUIRY_LIMITS = {
  organization: 100,
  contactName: 50,
  email: 254,
  message: 1000,
} as const

const numberFormatter = new Intl.NumberFormat('ja-JP')

export type InquiryField = 'organization' | 'contactName' | 'email' | 'plan' | 'message'

/** Field order on screen: the first invalid one gets focus. */
export const INQUIRY_FIELDS: InquiryField[] = [
  'organization',
  'contactName',
  'email',
  'plan',
  'message',
]

export interface InquiryFormValues {
  organization: string
  contactName: string
  email: string
  plan: PartnerPlan | ''
  message: string
}

export type InquiryFormErrors = Partial<Record<InquiryField, string>>

// One @, no spaces, a dot in the domain part, no dot at either end of the domain.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/

/** Counts characters the way people see them (emoji and kana count as one). */
export function textLength(value: string) {
  return Array.from(value.trim()).length
}

export function isPartnerPlan(value: unknown): value is PartnerPlan {
  return typeof value === 'string' && (PARTNER_PLANS as readonly string[]).includes(value)
}

export function isEmail(value: string) {
  return value.length <= INQUIRY_LIMITS.email && EMAIL_PATTERN.test(value)
}

/** Message for one field, or undefined when it is fine. */
export function inquiryFieldError(
  field: InquiryField,
  values: InquiryFormValues,
): string | undefined {
  const messages = ja.partnerApply.errors
  switch (field) {
    case 'organization':
    case 'contactName': {
      const length = textLength(values[field])
      if (length === 0) return messages.required
      if (length > INQUIRY_LIMITS[field])
        return messages.tooLong(numberFormatter.format(INQUIRY_LIMITS[field]))
      return undefined
    }
    case 'email': {
      const email = values.email.trim()
      if (!email) return messages.required
      return isEmail(email) ? undefined : messages.email
    }
    case 'plan':
      return isPartnerPlan(values.plan) ? undefined : messages.plan
    case 'message':
      return textLength(values.message) > INQUIRY_LIMITS.message
        ? messages.tooLong(numberFormatter.format(INQUIRY_LIMITS.message))
        : undefined
  }
}

export function validateInquiryForm(values: InquiryFormValues): InquiryFormErrors {
  const errors: InquiryFormErrors = {}
  for (const field of INQUIRY_FIELDS) {
    const error = inquiryFieldError(field, values)
    if (error) errors[field] = error
  }
  return errors
}
