import { paths } from '@/shared/lib/paths'
import { safeRedirect } from '@/shared/lib/safeRedirect'

const BASE = 'https://partner.invalid'

/**
 * Where to go after the partner login: only partner pages (/partner…), never the login itself,
 * another site or the app user's pages. Anything else goes to the event list.
 */
export function safePartnerRedirect(value: string | null): string {
  const home = paths.partnerHome()
  const inApp = safeRedirect(value, '')
  if (!inApp) return home
  let url: URL
  try {
    url = new URL(inApp, BASE)
  } catch {
    return home
  }
  // URL resolves "..", so "/partner/../me" is caught by the checks below.
  const { origin, pathname, search, hash } = url
  if (origin !== BASE) return home
  if (pathname !== home && !pathname.startsWith(`${home}/`)) return home
  const login = paths.partnerLogin()
  if (pathname === login || pathname.startsWith(`${login}/`)) return home
  return `${pathname}${search}${hash}`
}
