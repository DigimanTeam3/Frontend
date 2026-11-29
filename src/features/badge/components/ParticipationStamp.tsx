import type { CSSProperties } from 'react'
import { ja } from '@/shared/i18n/ja'
import { BadgeSticker } from '@/shared/ui/BadgeSticker'

export interface ParticipationStampProps {
  /** "11.29": the day the badge was earned. */
  date: string
  className?: string
  style?: CSSProperties
}

// The round "ADMITTED 参加" stamp of S10: the participation sticker (the same one that goes on
// the card), with the day on its last line.
export function ParticipationStamp({ date, className, style }: ParticipationStampProps) {
  return (
    <div
      role="img"
      style={style}
      aria-label={ja.participationBadge.stampLabel(date)}
      className={`size-[136px] -rotate-10 ${className ?? ''}`}
    >
      <BadgeSticker kind="participation" date={date} />
    </div>
  )
}
