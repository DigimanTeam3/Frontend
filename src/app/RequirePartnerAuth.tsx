import { Navigate, Outlet, useLocation } from 'react-router'
import { paths } from '@/shared/lib/paths'
import { usePartnerAuthStore } from '@/shared/stores/partnerAuthStore'

// Wraps partner pages that need the partner login (S23–S25). Logged-out partners go to
// /partner/login and come back here afterwards. Uses the partner login, not the app user's.
export function RequirePartnerAuth() {
  const isLoggedIn = usePartnerAuthStore((state) => state.accessToken !== null)
  const endedBy = usePartnerAuthStore((state) => state.endedBy)
  const { pathname, search } = useLocation()

  if (!isLoggedIn) {
    const here = pathname + search
    // After "log out", start over from the event list instead of coming back here.
    const keepPlace = endedBy !== 'loggedOut' && here !== paths.partnerHome()
    const to = keepPlace
      ? `${paths.partnerLogin()}?redirect=${encodeURIComponent(here)}`
      : paths.partnerLogin()
    return <Navigate to={to} replace />
  }
  return <Outlet />
}
