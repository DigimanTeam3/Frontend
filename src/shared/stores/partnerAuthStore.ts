import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Partner, PartnerKind, PartnerLoginResponse } from '@/shared/types/partner'

/** Why the partner login ended, so the login screen can say so. */
export type PartnerLoginEnd = 'expired' | 'loggedOut'

interface PartnerAuthState {
  accessToken: string | null
  expiresAt: string | null
  partner: Partner | null
  endedBy: PartnerLoginEnd | null
  login: (session: PartnerLoginResponse) => void
  logout: (endedBy: PartnerLoginEnd) => void
  clearEndedBy: () => void
}

type SavedPartnerAuth = Pick<PartnerAuthState, 'accessToken' | 'expiresAt' | 'partner'>

const PARTNER_KINDS: readonly PartnerKind[] = ['business', 'organization']

export function isPartnerLoginExpired(expiresAt: string | null | undefined) {
  const time = expiresAt ? Date.parse(expiresAt) : Number.NaN
  return Number.isNaN(time) || time <= Date.now()
}

function toPartner(value: unknown): Partner | null {
  const partner = value as Partial<Partner> | null | undefined
  if (typeof partner?.id !== 'number' || typeof partner.name !== 'string') return null
  const kind = PARTNER_KINDS.includes(partner.kind as PartnerKind)
    ? (partner.kind as PartnerKind)
    : 'business'
  return { id: partner.id, name: partner.name, kind }
}

const STORAGE_KEY = 'digiman.partnerAuth'

// Partner web login (S22). Kept apart from the app user's login (authStore): the two tokens are
// never sent to each other's APIs, and logging out of one leaves the other as it is.
export const usePartnerAuthStore = create<PartnerAuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      expiresAt: null,
      partner: null,
      endedBy: null,
      login: ({ accessToken, expiresAt, partner }) =>
        set({ accessToken, expiresAt, partner: toPartner(partner), endedBy: null }),
      logout: (endedBy) => set({ accessToken: null, expiresAt: null, partner: null, endedBy }),
      clearEndedBy: () => set({ endedBy: null }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ accessToken, expiresAt, partner }): SavedPartnerAuth => ({
        accessToken,
        expiresAt,
        partner,
      }),
      // Restore a saved login only while it is still valid.
      merge: (persisted, current) => {
        const saved = persisted as Partial<SavedPartnerAuth> | undefined
        if (typeof saved?.accessToken !== 'string') return current
        const partner = toPartner(saved.partner)
        if (isPartnerLoginExpired(saved.expiresAt) || !partner) {
          localStorage.removeItem(STORAGE_KEY)
          return { ...current, endedBy: 'expired' }
        }
        return {
          ...current,
          accessToken: saved.accessToken,
          expiresAt: saved.expiresAt ?? null,
          partner,
        }
      },
    },
  ),
)
