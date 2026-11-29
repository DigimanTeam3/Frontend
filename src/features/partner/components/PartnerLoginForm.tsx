import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { usePartnerLoginMutation } from '@/features/partner/api'
import { apiErrorField, isApiError } from '@/shared/api/errors'
import { ja } from '@/shared/i18n/ja'
import { isNetworkError } from '@/shared/lib/apiError'
import type { PartnerLoginResponse } from '@/shared/types/partner'
import { Button } from '@/shared/ui/Button'

const t = ja.partner.login

type Field = 'email' | 'password'
type FieldErrors = Partial<Record<Field, string>>

// Loose check only (something@something.tld); the server decides whether the account exists.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EMAIL_MAX = 254
const PASSWORD_MAX = 256
// Used when a 429 answer has no Retry-After header.
const DEFAULT_LOCK_SECONDS = 60

function validate(email: string, password: string): FieldErrors {
  const errors: FieldErrors = {}
  if (!email) errors.email = t.emailRequired
  else if (!EMAIL_PATTERN.test(email)) errors.email = t.emailInvalid
  if (!password) errors.password = t.passwordRequired
  return errors
}

/** Countdown for a locked form (429). `lockFor(seconds)` starts it; 0 seconds left = not locked. */
function useLockCountdown() {
  const [lock, setLock] = useState<{ until: number; now: number } | null>(null)
  const until = lock?.until ?? null
  useEffect(() => {
    if (until === null) return
    const timer = window.setInterval(() => {
      const now = Date.now()
      setLock(now >= until ? null : { until, now })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [until])
  const secondsLeft = lock ? Math.max(0, Math.ceil((lock.until - lock.now) / 1000)) : 0
  const lockFor = (seconds: number) => {
    const now = Date.now()
    setLock({ until: now + seconds * 1000, now })
  }
  return { secondsLeft, lockFor }
}

interface PartnerLoginFormProps {
  /** Shown above the form until the partner tries to log in (e.g. "logged out"). */
  notice: { text: string; tone: 'info' | 'error' } | null
  onLoggedIn: (session: PartnerLoginResponse) => void
}

// S22 form: email and password. Wrong pairs get one message that does not say which part is wrong.
export function PartnerLoginForm({ notice, onLoggedIn }: PartnerLoginFormProps) {
  const id = useId()
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [tried, setTried] = useState(false)
  const { secondsLeft, lockFor } = useLockCountdown()
  const { mutate, isPending } = usePartnerLoginMutation()
  // Set before mutate: a fast double click lands before isPending is on screen.
  const sending = useRef(false)
  const locked = secondsLeft > 0
  const [openingDemo, setOpeningDemo] = useState(false)

  const focusField = (field: Field) => (field === 'email' ? emailRef : passwordRef).current?.focus()

  const handleError = (error: unknown) => {
    if (isApiError(error, 429)) {
      lockFor(error.retryAfter ?? DEFAULT_LOCK_SECONDS)
      setFormError(null)
      return
    }
    if (isApiError(error, 400)) {
      const field = apiErrorField(error)
      if (field === 'email' || field === 'password') {
        setFieldErrors({ [field]: field === 'email' ? t.emailInvalid : t.passwordRequired })
        focusField(field)
        return
      }
    }
    if (isApiError(error, 401)) {
      setFormError(t.invalidCredentials)
      setPassword('')
      passwordRef.current?.focus()
      return
    }
    setFormError(isNetworkError(error) ? ja.common.offline : ja.common.error)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isPending || locked || sending.current) return
    setTried(true)
    setFormError(null)
    const trimmedEmail = email.trim()
    const errors = validate(trimmedEmail, password)
    setFieldErrors(errors)
    const firstInvalid = (['email', 'password'] as const).find((field) => errors[field])
    if (firstInvalid) {
      focusField(firstInvalid)
      return
    }
    sending.current = true
    mutate(
      { email: trimmedEmail, password },
      {
        onSuccess: onLoggedIn,
        onError: handleError,
        onSettled: () => {
          sending.current = false
        },
      },
    )
  }

  // Guest view: the sample session is loaded on demand, so its data stays out of the login page.
  const openDemo = async () => {
    if (isPending || sending.current) return
    sending.current = true
    setOpeningDemo(true)
    setFormError(null)
    try {
      const { partnerDemoSession } = await import('@/shared/api/partnerDemoData')
      onLoggedIn(partnerDemoSession())
    } catch (error) {
      setFormError(isNetworkError(error) ? ja.common.offline : ja.common.error)
    } finally {
      sending.current = false
      setOpeningDemo(false)
    }
  }

  const message = locked
    ? { text: t.rateLimited(secondsLeft), tone: 'error' as const }
    : formError
      ? { text: formError, tone: 'error' as const }
      : tried
        ? null
        : notice

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      {message && (
        <p
          role={message.tone === 'error' ? 'alert' : 'status'}
          className={`rounded-[10px] px-4 py-3 text-sm leading-relaxed ${
            message.tone === 'error' ? 'bg-danger/10 text-danger' : 'bg-surface-2 text-ink'
          }`}
        >
          {message.text}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-email`} className="text-[13px] font-bold">
          {t.email}
        </label>
        <input
          ref={emailRef}
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={EMAIL_MAX}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }))
          }}
          aria-invalid={fieldErrors.email ? true : undefined}
          aria-describedby={fieldErrors.email ? `${id}-email-error` : undefined}
          className={`h-12 rounded-[10px] border bg-surface px-3.5 text-[15px] outline-none focus:border-ink ${
            fieldErrors.email ? 'border-danger' : 'border-line'
          }`}
        />
        {fieldErrors.email && (
          <p id={`${id}-email-error`} className="text-[13px] text-danger">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-password`} className="text-[13px] font-bold">
          {t.password}
        </label>
        <div className="relative">
          <input
            ref={passwordRef}
            id={`${id}-password`}
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            maxLength={PASSWORD_MAX}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }))
            }}
            aria-invalid={fieldErrors.password ? true : undefined}
            aria-describedby={fieldErrors.password ? `${id}-password-error` : undefined}
            className={`h-12 w-full rounded-[10px] border bg-surface pr-24 pl-3.5 text-[15px] outline-none focus:border-ink ${
              fieldErrors.password ? 'border-danger' : 'border-line'
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-pressed={showPassword}
            className="absolute inset-y-1 right-1 rounded-lg px-3 text-[12px] font-bold text-ink-muted hover:bg-surface-2"
          >
            {showPassword ? t.hidePassword : t.showPassword}
          </button>
        </div>
        {fieldErrors.password && (
          <p id={`${id}-password-error`} className="text-[13px] text-danger">
            {fieldErrors.password}
          </p>
        )}
      </div>

      <Button
        type="submit"
        fullWidth
        disabled={isPending || locked || openingDemo}
        className="mt-1"
      >
        {isPending ? t.submitting : t.submit}
      </Button>

      <div className="flex items-center gap-3 text-[12px] text-ink-muted" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />
        {t.or}
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="flex flex-col gap-2">
        <Button
          type="button"
          variant="outline"
          fullWidth
          disabled={isPending || openingDemo}
          onClick={() => void openDemo()}
          aria-describedby={`${id}-demo-hint`}
        >
          {openingDemo ? t.demoOpening : t.demo}
        </Button>
        <p
          id={`${id}-demo-hint`}
          className="text-center text-[12px] leading-relaxed text-ink-muted"
        >
          {t.demoHint}
        </p>
      </div>
    </form>
  )
}
