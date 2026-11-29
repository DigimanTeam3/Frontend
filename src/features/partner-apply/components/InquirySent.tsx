import { useEffect, useRef } from 'react'
import { ja } from '@/shared/i18n/ja'
import { Button } from '@/shared/ui/Button'
import { CheckIcon } from '@/shared/ui/icons/CheckIcon'

const text = ja.partnerApply.sent

export interface InquirySentProps {
  /** Inquiry number from the 201 answer. null hides the number row. */
  inquiryId: string | null
  onAnother: () => void
  onPlans: () => void
}

// Shown in place of the form after a 201.
export function InquirySent({ inquiryId, onAnother, onPlans }: InquirySentProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  // Move focus here so screen readers read the result, not the button that is gone.
  useEffect(() => titleRef.current?.focus(), [])

  return (
    <div className="flex flex-col items-center gap-3 rounded-[14px] border border-line bg-surface px-6 py-8 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-gate-soft text-gate-ink">
        <CheckIcon className="size-8" />
      </div>
      <h3 ref={titleRef} tabIndex={-1} className="text-lg font-bold outline-none">
        {text.title}
      </h3>
      <p className="text-sm leading-relaxed text-ink-muted">{text.body}</p>
      {inquiryId && (
        <dl className="mt-1 w-full rounded-xl bg-paper px-4 py-3">
          <dt className="font-mono text-[11px] font-semibold tracking-[0.12em] text-ink-muted">
            {text.inquiryId}
          </dt>
          <dd className="mt-1 font-mono text-base font-bold break-all">{inquiryId}</dd>
        </dl>
      )}
      <div className="mt-2 flex w-full flex-col gap-2">
        <Button variant="outline" size="sm" fullWidth onClick={onPlans}>
          {text.toPlans}
        </Button>
        <Button variant="ghost" size="sm" fullWidth onClick={onAnother}>
          {text.another}
        </Button>
      </div>
    </div>
  )
}
