import { ja } from '@/shared/i18n/ja'
import type { ExperienceCard } from '@/shared/types/card'

/**
 * What the polaroid prints for an experience card: spread it into <PolaroidCard>.
 * The photo is my own one when I added it, else the event picture.
 */
export function polaroidCardText(card: ExperienceCard) {
  // The card prints the day of my visit: the day it was made (the last required mission is
  // submitted at the venue). Not eventDate: that is the first day of the event, months back for a
  // long one. Both are ISO 8601 in Seoul time ("2026-11-29T10:43:00+09:00"), so the first ten
  // characters are the day, no time zone math needed.
  const [year = '', month = '', day = ''] = (card.createdAt || card.eventDate || '')
    .slice(0, 10)
    .split('-')
  const titleJa = card.event?.titleJa ?? card.eventTitleJa ?? null
  return {
    photoUrl: card.userImage ?? card.eventImage,
    title: titleJa ?? card.event?.title ?? card.eventTitle ?? '',
    titleLang: titleJa === null ? ('ko' as const) : undefined,
    dateText: ja.polaroidCard.date(year, month, day),
    venueText: card.venueJa ?? card.venue,
    venueLang: card.venueJa === null ? ('ko' as const) : undefined,
    numberText: ja.polaroidCard.number(card.id),
  }
}
