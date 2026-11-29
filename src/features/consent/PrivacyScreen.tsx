import { useId } from 'react'
import { useMyConsentsQuery, useSaveVisitStatsConsentMutation } from '@/features/consent/api'
import { formatDay } from '@/shared/i18n/format'
import { ja } from '@/shared/i18n/ja'
import type { VisitStatsConsent } from '@/shared/types/consent'
import { State } from '@/shared/ui/State'

// S20 privacy and consent settings (/me/privacy, from the ticket wallet), proposed layout (not in
// Figma yet): the visit stats consent of S19 as a switch, and how personal data is used.
export function PrivacyScreen() {
  const { privacy: copy } = ja
  const consentsQuery = useMyConsentsQuery()
  const consents = consentsQuery.data

  return (
    <section className="flex flex-1 flex-col gap-6">
      <h1 className="text-[22px] leading-[1.4] font-bold text-ink">{copy.title}</h1>

      <div className="flex flex-col gap-3">
        <h2 className="text-base leading-normal font-bold text-ink">{copy.consentHeading}</h2>
        {consents ? (
          <VisitStatsSetting consent={consents.visitStats} />
        ) : consentsQuery.isError ? (
          <State kind="error" onRetry={() => void consentsQuery.refetch()} />
        ) : (
          <div
            role="status"
            className="h-[132px] w-full rounded-[14px] bg-ink/5 motion-safe:animate-pulse"
          >
            <span className="sr-only">{ja.common.loading}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-base leading-normal font-bold text-ink">{copy.handlingHeading}</h2>
        <dl className="flex flex-col rounded-[14px] border border-line bg-surface px-4">
          {copy.handling.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-1 border-b border-line py-3.5 last:border-b-0"
            >
              <dt className="text-sm leading-normal font-bold text-ink">{item.title}</dt>
              <dd className="text-[13px] leading-[1.6] text-ink-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function VisitStatsSetting({ consent }: { consent: VisitStatsConsent }) {
  const { visitStats: copy } = ja.privacy
  const save = useSaveVisitStatsConsentMutation()
  const labelId = useId()
  const bodyId = useId()
  // While saving, the switch already shows the new value; a failed save puts the saved one back.
  const on = save.isPending ? save.variables : consent.agreed === true
  const status =
    consent.agreed === null
      ? copy.status.unanswered
      : consent.agreed
        ? copy.status.agreed
        : copy.status.declined

  return (
    <div className="flex flex-col gap-3 rounded-[14px] border border-line bg-surface p-4">
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p id={labelId} className="text-[15px] leading-[1.5] font-bold text-ink">
            {copy.label}
          </p>
          <p id={bodyId} className="text-[13px] leading-[1.6] text-ink-muted">
            {copy.body}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-labelledby={labelId}
          aria-describedby={bodyId}
          disabled={save.isPending}
          onClick={() => save.mutate(!on)}
          className={`relative mt-0.5 h-[30px] w-[50px] shrink-0 rounded-full transition-colors duration-150 ease-out disabled:opacity-60 ${
            on ? 'bg-gate' : 'bg-ink/20'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute top-[3px] left-[3px] size-6 rounded-full bg-white shadow-sm motion-safe:transition-transform ${
              on ? 'translate-x-5' : ''
            }`}
          />
        </button>
      </div>
      <p className="text-xs leading-normal text-ink-faint">
        {status}
        {consent.updatedAt &&
          ` · ${copy.updatedAt(formatDay(consent.updatedAt, { withYear: true }))}`}
      </p>
      <p className="text-xs leading-normal text-ink-muted">{copy.offNote}</p>
      {save.isError && (
        <p role="alert" className="text-[13px] leading-[1.6] text-danger">
          {ja.privacy.saveError}
        </p>
      )}
    </div>
  )
}
