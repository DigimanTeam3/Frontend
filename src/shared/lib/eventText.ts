import type { EventCategory } from '@/shared/types/event'
import { ja } from '@/shared/i18n/ja'

/** Japanese text first, original (Korean) text when there is no translation. */
export function preferJa(jaText: string | null, original: string): string
export function preferJa(jaText: string | null, original: string | null): string | null
export function preferJa(jaText: string | null, original: string | null) {
  return jaText ?? original
}

export function categoryLabel(category: EventCategory) {
  return ja.eventCategory[category]
}

export type EventStatus = 'upcoming' | 'ongoing' | 'ended'

export function eventStatus(startIso: string, endIso: string, now = new Date()): EventStatus {
  if (now < new Date(startIso)) return 'upcoming'
  if (now > new Date(endIso)) return 'ended'
  return 'ongoing'
}
