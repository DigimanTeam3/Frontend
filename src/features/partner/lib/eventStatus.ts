import type { PartnerEvent } from '@/shared/types/partner'

export type PartnerEventStatus = 'upcoming' | 'ongoing' | 'ended'

/** Before, during or after the event, from its dates. */
export function partnerEventStatus(
  event: Pick<PartnerEvent, 'startDate' | 'endDate'>,
  now = Date.now(),
): PartnerEventStatus {
  const start = Date.parse(event.startDate)
  const end = Date.parse(event.endDate)
  if (!Number.isNaN(start) && now < start) return 'upcoming'
  if (!Number.isNaN(end) && now > end) return 'ended'
  return 'ongoing'
}
