import { ja } from '@/shared/i18n/ja'
import { CheckIcon } from '@/shared/ui/icons/CheckIcon'
import { buttonClassName } from '@/shared/ui/buttonStyles'
import { PARTNER_PLANS, type PartnerPlan } from '@/shared/types/partnerInquiry'

const text = ja.partnerApply

// One print color per plan, from the event category colors.
const PLAN_COLOR: Record<PartnerPlan, { band: string; ink: string; soft: string }> = {
  brand_mission: { band: 'bg-gate', ink: 'text-gate-ink', soft: 'bg-gate-soft' },
  verified_visit: { band: 'bg-exhibit', ink: 'text-exhibit', soft: 'bg-exhibit-soft' },
  promotion: { band: 'bg-stage', ink: 'text-stage', soft: 'bg-stage-soft' },
}

export interface PlanListProps {
  selected: PartnerPlan | ''
  onChoose: (plan: PartnerPlan) => void
}

// Three plans: what each one gives. No prices on screen.
export function PlanList({ selected, onChoose }: PlanListProps) {
  return (
    <ol className="flex flex-col gap-4">
      {PARTNER_PLANS.map((plan, index) => {
        const copy = text.plans[plan]
        const color = PLAN_COLOR[plan]
        const isSelected = selected === plan
        return (
          <li
            key={plan}
            aria-labelledby={`plan-${plan}-name`}
            className={`overflow-hidden rounded-[14px] border bg-surface transition-colors duration-150 ${
              isSelected ? 'border-ink' : 'border-line'
            }`}
          >
            <div aria-hidden="true" className={`h-1.5 ${color.band}`} />
            <div className="flex flex-col gap-3 p-5">
              <p className={`font-mono text-xs font-semibold tracking-[0.12em] ${color.ink}`}>
                {text.planNumber(String(index + 1).padStart(2, '0'))}
              </p>
              <h3 id={`plan-${plan}-name`} className="text-lg leading-snug font-bold">
                {copy.name}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">{copy.summary}</p>
              <ul className="flex flex-col gap-2">
                {copy.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm leading-relaxed">
                    <span
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${color.soft} ${color.ink}`}
                    >
                      <CheckIcon className="size-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onChoose(plan)}
                aria-describedby={`plan-${plan}-name`}
                className={`${buttonClassName({ variant: isSelected ? 'primary' : 'outline', size: 'sm', fullWidth: true })} mt-1`}
              >
                {text.choosePlan}
              </button>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
