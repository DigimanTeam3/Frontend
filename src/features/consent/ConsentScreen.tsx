import { useNavigate, useSearchParams } from 'react-router'
import { useSaveVisitStatsConsentMutation } from '@/features/consent/api'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { safeRedirect } from '@/shared/lib/safeRedirect'
import { Button } from '@/shared/ui/Button'
import { CheckIcon } from '@/shared/ui/icons/CheckIcon'
import { PeopleIcon } from '@/shared/ui/icons/PeopleIcon'

// S19 visit stats consent (/consent?redirect=<check-in path>), proposed layout (not in Figma yet):
// asked once before the first check-in (S09 opens it). Either answer is saved and the user goes
// back to where they came from; declining keeps the check-in working as before.
export function ConsentScreen() {
  const { consent: copy } = ja
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = safeRedirect(searchParams.get('redirect'), paths.home())
  const save = useSaveVisitStatsConsentMutation()
  const pendingAnswer = save.isPending ? save.variables : undefined

  const answer = (agreed: boolean) => {
    if (save.isPending) return
    save.mutate(agreed, { onSuccess: () => navigate(redirect, { replace: true }) })
  }

  return (
    <section className="flex flex-1 flex-col">
      <div className="flex flex-col items-center gap-5 pt-5 pb-6">
        {/* Shrinks on short screens so the buttons stay in view (same as the S09 intro). */}
        <div
          aria-hidden="true"
          className="flex size-[min(180px,24dvh)] shrink-0 items-center justify-center rounded-full bg-gate-soft text-gate-ink [&>svg]:size-12"
        >
          <PeopleIcon />
        </div>
        <h1 className="text-center font-mincho text-2xl leading-[1.3] font-extrabold tracking-[0.01em] text-ink">
          {copy.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="text-center text-[13px] leading-[1.6] text-balance text-ink-muted">
          {copy.body}
        </p>
        <ul className="flex w-full flex-col gap-2.5 rounded-[14px] border border-line bg-surface p-4">
          {copy.points.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gate-soft text-gate-ink [&>svg]:size-4"
              >
                <CheckIcon />
              </span>
              <span className="min-w-0 pt-0.5 text-[13px] leading-[1.6] text-ink">{point}</span>
            </li>
          ))}
        </ul>
        <p className="text-center text-xs leading-normal text-ink-faint">{copy.laterNote}</p>
      </div>

      <div className="mt-auto flex flex-col gap-2.5">
        {save.isError && (
          <p role="alert" className="text-center text-[13px] leading-[1.6] text-danger">
            {copy.saveError}
          </p>
        )}
        <Button
          variant="accent"
          fullWidth
          disabled={save.isPending}
          aria-busy={pendingAnswer === true}
          onClick={() => answer(true)}
        >
          {pendingAnswer === true ? copy.saving : copy.agree}
        </Button>
        <Button
          variant="outline"
          fullWidth
          disabled={save.isPending}
          aria-busy={pendingAnswer === false}
          onClick={() => answer(false)}
        >
          {pendingAnswer === false ? copy.saving : copy.decline}
        </Button>
      </div>
    </section>
  )
}
