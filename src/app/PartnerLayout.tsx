import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { logoutPartner } from '@/shared/api/partnerClient'
import { isPartnerDemo } from '@/shared/api/partnerDemo'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { usePartnerAuthStore } from '@/shared/stores/partnerAuthStore'
import { LogoutIcon } from '@/shared/ui/icons/LogoutIcon'

const t = ja.partner

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex h-14 items-center border-b-2 px-1 text-sm font-bold transition-colors duration-150 ${
    isActive ? 'border-ink text-ink' : 'border-transparent text-ink-muted hover:text-ink'
  }`

// Frame of the partner web (/admin/*, S22–S26) for event organizers. Unlike the app's RootLayout
// it has no tab bar and is laid out for wide screens first, but still fits a phone.
export function PartnerLayout() {
  const partner = usePartnerAuthStore((state) => state.partner)
  const demo = usePartnerAuthStore((state) => isPartnerDemo(state.accessToken))

  return (
    <div className="flex min-h-dvh flex-col bg-app text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1120px] items-center gap-4 px-4 sm:gap-8 sm:px-8">
          <Link
            to={paths.partnerHome()}
            className="flex h-14 shrink-0 items-baseline gap-1.5 font-bold"
          >
            <span className="text-[17px] tracking-tight">{t.brand}</span>
            <span className="rounded-full bg-gate-soft px-2 py-0.5 text-[11px] text-gate-ink">
              {t.brandSub}
            </span>
          </Link>
          {partner && (
            <nav aria-label={t.nav.label} className="flex min-w-0 gap-5 overflow-x-auto">
              <NavLink to={paths.partnerHome()} end className={navLinkClass}>
                {t.nav.events}
              </NavLink>
              {/* S25: organization stats, only for ward offices and tourism bodies. */}
              {partner.kind === 'organization' && (
                <NavLink to={paths.partnerOrg()} className={navLinkClass}>
                  {t.nav.org}
                </NavLink>
              )}
            </nav>
          )}
          {partner && (
            <div className="ml-auto flex min-w-0 items-center gap-3">
              <span className="hidden truncate text-sm text-ink-muted md:block">
                {partner.name}
              </span>
              <button
                type="button"
                onClick={() => logoutPartner('loggedOut')}
                className="flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] border border-line px-3 text-[13px] font-bold text-ink transition-colors duration-150 hover:bg-surface-2"
              >
                <LogoutIcon className="size-4" />
                <span className="sr-only sm:not-sr-only">{t.logout}</span>
              </button>
            </div>
          )}
        </div>
      </header>
      {demo && (
        <p className="bg-gate-soft px-4 py-2 text-center text-[12px] font-bold text-gate-ink">
          {t.demoBadge}
        </p>
      )}
      <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col px-4 py-6 pb-[calc(env(safe-area-inset-bottom)+32px)] sm:px-8 sm:py-10">
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  )
}
