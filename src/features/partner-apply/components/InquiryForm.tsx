import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useSendPartnerInquiryMutation } from '@/features/partner-apply/api'
import { serverFieldErrors } from '@/features/partner-apply/serverErrors'
import { useRetryCountdown } from '@/features/partner-apply/useRetryCountdown'
import {
  INQUIRY_FIELDS,
  INQUIRY_LIMITS,
  textLength,
  validateInquiryForm,
  type InquiryField,
  type InquiryFormErrors,
  type InquiryFormValues,
} from '@/features/partner-apply/validation'
import { isApiError } from '@/shared/api/errors'
import { ja } from '@/shared/i18n/ja'
import { PARTNER_PLANS, type PartnerPlan } from '@/shared/types/partnerInquiry'
import { Button } from '@/shared/ui/Button'

const text = ja.partnerApply
/** Wait when a 429 comes without Retry-After. */
const DEFAULT_RETRY_SECONDS = 60
const numberFormatter = new Intl.NumberFormat('ja-JP')
const formatNumber = (value: number) => numberFormatter.format(value)

type TextField = Exclude<InquiryField, 'plan'>

export interface InquiryFormProps {
  plan: PartnerPlan | ''
  onPlanChange: (plan: PartnerPlan) => void
  /** Called after a 201 with the inquiry number (null when a bot filled the hidden field). */
  onSent: (inquiryId: string | null) => void
}

const fieldBox =
  'w-full rounded-xl border bg-surface px-4 py-3 text-base outline-none transition-colors duration-150 focus:border-ink'

export function InquiryForm({ plan, onPlanChange, onSent }: InquiryFormProps) {
  const mutation = useSendPartnerInquiryMutation()
  const countdown = useRetryCountdown()
  const [fields, setFields] = useState<Record<TextField, string>>({
    organization: '',
    contactName: '',
    email: '',
    message: '',
  })
  // Hidden field only bots fill in (spam check). Kept apart from the real values.
  const [honeypot, setHoneypot] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [serverErrors, setServerErrors] = useState<InquiryFormErrors>({})
  const [formError, setFormError] = useState<string | null>(null)

  // The plan can also change from the plan cards above the form: drop its server error then too.
  const [planShown, setPlanShown] = useState(plan)
  if (plan !== planShown) {
    setPlanShown(plan)
    setServerErrors((current) => ({ ...current, plan: undefined }))
  }

  const values: InquiryFormValues = { ...fields, plan }
  // Client checks win; a server error stays until that field is edited.
  const errors: InquiryFormErrors = {
    ...serverErrors,
    ...(submitted ? validateInquiryForm(values) : {}),
  }
  const waiting = countdown.secondsLeft > 0
  const locked = mutation.isPending || waiting
  // Set before mutate: a fast double click lands before isPending is on screen.
  const sending = useRef(false)

  const clearServerError = (field: InquiryField) => {
    setServerErrors((current) => ({ ...current, [field]: undefined }))
    setFormError(null)
  }
  const update = (field: TextField, value: string) => {
    setFields((current) => ({ ...current, [field]: value }))
    clearServerError(field)
  }
  const choosePlan = (next: PartnerPlan) => {
    onPlanChange(next)
    setFormError(null)
  }

  const showServerError = (error: unknown) => {
    if (isApiError(error, 'RATE_LIMITED') || isApiError(error, 429)) {
      countdown.start(error.retryAfter ?? DEFAULT_RETRY_SECONDS)
      setFormError(text.errors.RATE_LIMITED)
      return
    }
    const byField = serverFieldErrors(error, values)
    if (byField) {
      setServerErrors(byField)
      focusFirst(byField)
      return
    }
    // No answer at all (fetch TypeError) reads differently from a server error.
    setFormError(isApiError(error) ? text.errors.server : ja.common.offline)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (locked || sending.current) return
    setSubmitted(true)
    setFormError(null)
    const found = validateInquiryForm(values)
    if (focusFirst(found)) return
    // A bot filled the hidden field: look sent, send nothing.
    if (honeypot) {
      onSent(null)
      return
    }
    sending.current = true
    mutation.mutate(
      {
        organization: fields.organization.trim(),
        contactName: fields.contactName.trim(),
        email: fields.email.trim(),
        plan: plan as PartnerPlan,
        message: fields.message.trim(),
      },
      {
        onSuccess: (data) => onSent(data.inquiryId),
        onError: showServerError,
        onSettled: () => {
          sending.current = false
        },
      },
    )
  }

  const describedBy = (field: InquiryField, extra?: string) =>
    [extra, errors[field] ? `inquiry-${field}-error` : undefined].filter(Boolean).join(' ') ||
    undefined
  const border = (field: InquiryField) => (errors[field] ? 'border-danger' : 'border-line')
  const messageLength = textLength(fields.message)

  return (
    <form noValidate onSubmit={submit} className="relative flex flex-col gap-5">
      <TextInput
        field="organization"
        label={text.organization}
        placeholder={text.organizationPlaceholder}
        autoComplete="organization"
        value={fields.organization}
        error={errors.organization}
        onChange={update}
        className={`${fieldBox} ${border('organization')}`}
        describedBy={describedBy('organization')}
      />
      <TextInput
        field="contactName"
        label={text.contactName}
        placeholder={text.contactNamePlaceholder}
        autoComplete="name"
        value={fields.contactName}
        error={errors.contactName}
        onChange={update}
        className={`${fieldBox} ${border('contactName')}`}
        describedBy={describedBy('contactName')}
      />
      <TextInput
        field="email"
        type="email"
        inputMode="email"
        label={text.email}
        placeholder={text.emailPlaceholder}
        autoComplete="email"
        value={fields.email}
        error={errors.email}
        onChange={update}
        className={`${fieldBox} ${border('email')}`}
        describedBy={describedBy('email')}
      />

      <fieldset
        id="inquiry-plan"
        tabIndex={-1}
        aria-describedby={describedBy('plan')}
        className="outline-none"
      >
        <legend className="mb-2 flex items-center gap-2 text-sm font-bold">
          {text.plan}
          <Tag kind="required" />
        </legend>
        <div className="flex flex-col gap-2">
          {PARTNER_PLANS.map((option) => (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border bg-surface px-4 py-3 text-sm transition-colors duration-150 has-[:checked]:border-ink has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink/30 ${border('plan')}`}
            >
              <input
                type="radio"
                name="plan"
                value={option}
                checked={plan === option}
                onChange={() => choosePlan(option)}
                className="size-4 accent-ink"
              />
              <span className="font-bold">{text.plans[option].name}</span>
            </label>
          ))}
        </div>
        <ErrorText field="plan" error={errors.plan} />
      </fieldset>

      <div>
        <label htmlFor="inquiry-message" className="mb-2 flex items-center gap-2 text-sm font-bold">
          {text.message}
          <Tag kind="optional" />
        </label>
        <textarea
          id="inquiry-message"
          rows={5}
          placeholder={text.messagePlaceholder}
          value={fields.message}
          onChange={(e) => update('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message', 'inquiry-message-count')}
          className={`${fieldBox} ${border('message')} resize-y leading-relaxed`}
        />
        <p
          id="inquiry-message-count"
          className={`mt-1 text-right font-mono text-xs ${
            messageLength > INQUIRY_LIMITS.message ? 'text-danger' : 'text-ink-muted'
          }`}
        >
          {text.count(formatNumber(messageLength), formatNumber(INQUIRY_LIMITS.message))}
        </p>
        <ErrorText field="message" error={errors.message} />
      </div>

      {/* Spam check: off screen, out of the tab order and hidden from screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="inquiry-website">{text.honeypot}</label>
        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <p className="text-xs leading-relaxed text-ink-muted">{text.privacy}</p>

      {formError && (
        <p role="alert" className="text-center text-sm text-danger">
          {formError}
        </p>
      )}

      <Button
        type="submit"
        fullWidth
        disabled={locked}
        aria-describedby={waiting ? 'inquiry-submit-wait' : undefined}
      >
        {mutation.isPending ? text.submitting : text.submit}
      </Button>
      {waiting && (
        <p
          id="inquiry-submit-wait"
          aria-live="polite"
          className="-mt-3 text-center font-mono text-xs text-ink-muted"
        >
          {text.retryIn(formatNumber(countdown.secondsLeft))}
        </p>
      )}
    </form>
  )
}

/** Moves focus to the first field with an error. True when there was one. */
function focusFirst(errors: InquiryFormErrors) {
  const first = INQUIRY_FIELDS.find((field) => errors[field])
  if (!first) return false
  const target =
    first === 'plan'
      ? document.querySelector<HTMLInputElement>('#inquiry-plan input[type="radio"]')
      : document.getElementById(`inquiry-${first}`)
  target?.focus()
  return true
}

function Tag({ kind }: { kind: 'required' | 'optional' }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[11px] leading-none font-bold ${
        kind === 'required' ? 'bg-gate-soft text-gate-ink' : 'bg-surface-2 text-ink-muted'
      }`}
    >
      {kind === 'required' ? text.required : text.optional}
    </span>
  )
}

function ErrorText({ field, error }: { field: InquiryField; error?: string }): ReactNode {
  if (!error) return null
  return (
    <p id={`inquiry-${field}-error`} className="mt-1 text-sm text-danger">
      {error}
    </p>
  )
}

interface TextInputProps {
  field: Exclude<TextField, 'message'>
  label: string
  placeholder: string
  autoComplete: string
  type?: 'text' | 'email'
  inputMode?: 'email'
  value: string
  error?: string
  onChange: (field: TextField, value: string) => void
  className: string
  describedBy?: string
}

function TextInput({
  field,
  label,
  placeholder,
  autoComplete,
  type = 'text',
  inputMode,
  value,
  error,
  onChange,
  className,
  describedBy,
}: TextInputProps) {
  const id = `inquiry-${field}`
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center gap-2 text-sm font-bold">
        {label}
        <Tag kind="required" />
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        required
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={className}
      />
      <ErrorText field={field} error={error} />
    </div>
  )
}
