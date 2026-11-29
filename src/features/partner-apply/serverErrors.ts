import {
  INQUIRY_FIELDS,
  inquiryFieldError,
  type InquiryField,
  type InquiryFormErrors,
  type InquiryFormValues,
} from '@/features/partner-apply/validation'
import { apiErrorField, isApiError } from '@/shared/api/errors'
import { ja } from '@/shared/i18n/ja'

const isInquiryField = (value: unknown): value is InquiryField =>
  typeof value === 'string' && (INQUIRY_FIELDS as string[]).includes(value)

/** Fields a 400 VALIDATION_ERROR points at: `field`, plus the last `loc` part of each `detail.errors`. */
function invalidFields(error: unknown): InquiryField[] {
  const fields = new Set<InquiryField>()
  const field = apiErrorField(error)
  if (isInquiryField(field)) fields.add(field)
  const detail = isApiError(error) ? error.body?.detail : undefined
  const list = (detail as { errors?: unknown } | undefined)?.errors
  if (Array.isArray(list)) {
    for (const item of list) {
      const loc = (item as { loc?: unknown } | null)?.loc
      const last = Array.isArray(loc) ? loc[loc.length - 1] : undefined
      if (isInquiryField(last)) fields.add(last)
    }
  }
  return [...fields]
}

/**
 * Per-field messages for a 400 VALIDATION_ERROR, or null when it names no field we know
 * (then the screen shows one message for the whole form).
 */
export function serverFieldErrors(
  error: unknown,
  values: InquiryFormValues,
): InquiryFormErrors | null {
  if (!isApiError(error, 'VALIDATION_ERROR')) return null
  const fields = invalidFields(error)
  if (fields.length === 0) return null
  const errors: InquiryFormErrors = {}
  for (const field of fields) {
    // Our own message when the rule we know explains it, otherwise a general one.
    errors[field] =
      inquiryFieldError(field, values) ??
      (field === 'email' ? ja.partnerApply.errors.email : ja.partnerApply.errors.invalid)
  }
  return errors
}
