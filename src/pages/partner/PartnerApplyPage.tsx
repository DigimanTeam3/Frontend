import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { InquiryForm } from '@/features/partner-apply/components/InquiryForm'
import { InquirySent } from '@/features/partner-apply/components/InquirySent'
import { PlanList } from '@/features/partner-apply/components/PlanList'
import { isPartnerPlan } from '@/features/partner-apply/validation'
import { ja } from '@/shared/i18n/ja'
import { buttonClassName } from '@/shared/ui/buttonStyles'
import type { PartnerPlan } from '@/shared/types/partnerInquiry'

const text = ja.partnerApply

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: reduceMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
}

// S26. Plans for partners and the inquiry form. No login needed.
// `?plan=verified_visit` opens with that plan chosen.
export function PartnerApplyPage() {
  const [searchParams] = useSearchParams()
  const [plan, setPlan] = useState<PartnerPlan | ''>(() => {
    const fromUrl = searchParams.get('plan')
    return isPartnerPlan(fromUrl) ? fromUrl : ''
  })
  // undefined: form showing. string | null: sent (null = no number to show).
  const [sent, setSent] = useState<string | null | undefined>(undefined)
  // New key = a fresh, empty form after "send another".
  const [formKey, setFormKey] = useState(0)

  const choosePlan = (next: PartnerPlan) => {
    setPlan(next)
    if (sent !== undefined) {
      setSent(undefined)
      setFormKey((key) => key + 1)
    }
    scrollToSection('partner-inquiry')
  }

  const sendAnother = () => {
    setSent(undefined)
    setPlan('')
    setFormKey((key) => key + 1)
  }

  return (
    <div className="flex flex-col gap-10 pb-4">
      <header className="flex flex-col gap-3 pt-2">
        <p className="font-mono text-xs font-semibold tracking-[0.12em] text-gate-ink">
          {text.eyebrow}
        </p>
        <h1 className="text-[26px] leading-[1.35] font-bold whitespace-pre-line">{text.title}</h1>
        <p className="text-sm leading-relaxed text-ink-muted">{text.lead}</p>
        <a
          href="#partner-inquiry"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('partner-inquiry')
          }}
          className={`${buttonClassName({ variant: 'accent', size: 'sm' })} mt-1 self-start`}
        >
          {text.toForm}
        </a>
      </header>

      <section id="partner-plans" aria-labelledby="partner-plans-title" className="scroll-mt-16">
        <h2 id="partner-plans-title" className="mb-4 text-xl font-bold">
          {text.plansTitle}
        </h2>
        <PlanList selected={plan} onChoose={choosePlan} />
      </section>

      <section
        id="partner-inquiry"
        aria-labelledby="partner-inquiry-title"
        className="scroll-mt-16"
      >
        <h2 id="partner-inquiry-title" className="text-xl font-bold">
          {text.formTitle}
        </h2>
        <p className="mt-2 mb-5 text-sm leading-relaxed text-ink-muted">{text.formLead}</p>
        {sent === undefined ? (
          <InquiryForm key={formKey} plan={plan} onPlanChange={setPlan} onSent={setSent} />
        ) : (
          <InquirySent
            inquiryId={sent}
            onAnother={sendAnother}
            onPlans={() => scrollToSection('partner-plans')}
          />
        )}
      </section>
    </div>
  )
}
