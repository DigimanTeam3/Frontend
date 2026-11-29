// Brand page (S21). Matches the API proposal "[S21 - API 명세 제안] [S21] feat: brand page #126".
// `…Ja` fields are Japanese text; null means only the original (Korean) text exists.
import type { EventListItem } from '@/shared/types/event'
import type { MissionVerificationMethod } from '@/shared/types/mission'

/** A mission only this brand offers. It opens at the event of `eventId` after the check-in. */
export interface BrandMission {
  id: number
  eventId: number
  title: string
  titleJa: string | null
  description: string | null
  descriptionJa: string | null
  verificationMethod: MissionVerificationMethod
  /** Sticker given when the mission is done (`stickers[].id`); null when there is none. */
  stickerId: number | null
}

/** A sticker the brand gives out. */
export interface BrandSticker {
  id: number
  name: string
  nameJa: string | null
  /** https URL of a transparent PNG; null draws the default shape. */
  imageUrl: string | null
}

/** GET /api/brands/{brandId} */
export interface BrandDetail {
  id: number
  name: string
  nameJa: string | null
  /** https URL; null draws the first letter of the name instead. */
  logoUrl: string | null
  description: string
  descriptionJa: string | null
  /** Events of this brand that have not ended, by start date. */
  events: EventListItem[]
  missions: BrandMission[]
  stickers: BrandSticker[]
}
