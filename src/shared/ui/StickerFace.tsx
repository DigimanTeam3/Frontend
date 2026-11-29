import { isBadgeType, type StickerType } from '@/shared/lib/stickers'
import { BadgeSticker } from '@/shared/ui/BadgeSticker'
import { MissionSticker } from '@/shared/ui/MissionSticker'

export interface StickerArtProps {
  type: StickerType
}

// The picture of a sticker, upright: a round badge or the sticker of a mission. Fills the width
// of its box.
export function StickerArt({ type }: StickerArtProps) {
  return isBadgeType(type) ? <BadgeSticker kind={type} /> : <MissionSticker kind={type} />
}

export interface StickerFaceProps {
  type: StickerType
  /** Degrees, clockwise. */
  tilt: number
}

// A sticker at its tilt. Fills the width of its box.
export function StickerFace({ type, tilt }: StickerFaceProps) {
  return (
    <span className="block" style={{ rotate: `${tilt}deg` }}>
      <StickerArt type={type} />
    </span>
  )
}
