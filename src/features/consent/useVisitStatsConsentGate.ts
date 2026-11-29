import { useState } from 'react'
import { useLocation } from 'react-router'
import { useMyConsentsQuery } from '@/features/consent/api'
import { paths } from '@/shared/lib/paths'

export type VisitStatsConsentGate =
  | { kind: 'checking' }
  /** Not answered yet: open S19 at `to`, which comes back here once answered. */
  | { kind: 'ask'; to: string }
  | { kind: 'pass' }

// Used by S09 before the check-in opens: asks the visit stats consent (S19) once, the first
// time. The consent never blocks the check-in, so a failed read lets the check-in go on
// (unanswered counts as not agreed).
export function useVisitStatsConsentGate(): VisitStatsConsentGate {
  const { pathname, search } = useLocation()
  const consentsQuery = useMyConsentsQuery()
  const consents = consentsQuery.data
  // Once let through, stays so: a later refetch must not pull an open check-in away to S19.
  const [passed, setPassed] = useState(false)

  let gate: VisitStatsConsentGate
  if (consents) {
    gate =
      consents.visitStats.agreed === null
        ? { kind: 'ask', to: paths.consent(pathname + search) }
        : { kind: 'pass' }
  } else {
    gate = consentsQuery.isError ? { kind: 'pass' } : { kind: 'checking' }
  }

  if (passed) return { kind: 'pass' }
  if (gate.kind === 'pass') setPassed(true)
  return gate
}
