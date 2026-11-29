import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'
import { PartnerLoginForm } from '@/features/partner/components/PartnerLoginForm'
import { safePartnerRedirect } from '@/features/partner/lib/partnerRedirect'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { usePartnerAuthStore } from '@/shared/stores/partnerAuthStore'

const t = ja.partner.login

// S22 partner login. /partner/login?redirect=<partner path> comes back there after login.
export function PartnerLoginPage() {
  const [searchParams] = useSearchParams()
  const isLoggedIn = usePartnerAuthStore((state) => state.accessToken !== null)
  const login = usePartnerAuthStore((state) => state.login)
  const clearEndedBy = usePartnerAuthStore((state) => state.clearEndedBy)
  // Read why the last login ended once, for this visit; the store flag is reset below.
  const [endedBy] = useState(() => usePartnerAuthStore.getState().endedBy)

  useEffect(() => {
    if (endedBy) clearEndedBy()
  }, [endedBy, clearEndedBy])

  if (isLoggedIn) return <Navigate to={safePartnerRedirect(searchParams.get('redirect'))} replace />

  const notice =
    endedBy === 'expired'
      ? { text: t.expired, tone: 'error' as const }
      : endedBy === 'loggedOut'
        ? { text: t.loggedOut, tone: 'info' as const }
        : null

  return (
    <section className="flex flex-1 items-start justify-center sm:items-center">
      <div className="w-full max-w-[420px] rounded-[18px] border border-line bg-surface p-6 sm:p-9">
        <h1 className="text-[22px] leading-snug font-bold">{t.title}</h1>
        <p className="mt-2 mb-7 text-[13px] leading-[1.7] text-ink-muted">{t.lead}</p>
        <PartnerLoginForm notice={notice} onLoggedIn={login} />
        <p className="mt-7 border-t border-line pt-5 text-center text-[13px] text-ink-muted">
          {t.apply}{' '}
          <Link to={paths.partnerApply()} className="font-bold text-gate-ink underline">
            {t.applyLink}
          </Link>
        </p>
      </div>
    </section>
  )
}
