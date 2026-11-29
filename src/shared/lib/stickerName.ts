import { ja } from '@/shared/i18n/ja'
import { isBadgeType, type StickerType } from '@/shared/lib/stickers'

// Names of a sticker for screen readers: a badge has its own texts, a mission sticker is named
// by the word drawn on it.
const missionLabel = (type: Exclude<StickerType, 'participation' | 'complete'>) =>
  ja.missionSticker.face[type].label

/** "完走バッジ", "ステッカー「おすすめ」". */
export function stickerName(type: StickerType) {
  return isBadgeType(type)
    ? ja.complete.badgeName[type]
    : ja.complete.missionSticker.name(missionLabel(type))
}

/** The tray button of a sticker that can be put on the card. */
export function placeStickerLabel(type: StickerType) {
  return isBadgeType(type)
    ? ja.complete.placeBadge[type]
    : ja.complete.missionSticker.place(missionLabel(type))
}

/** The tray button of a sticker that is on the card already. */
export function usedStickerLabel(type: StickerType) {
  return isBadgeType(type)
    ? ja.complete.usedBadge[type]
    : ja.complete.missionSticker.used(missionLabel(type))
}

/** The remove button of a sticker on the card. */
export function removeStickerLabel(type: StickerType) {
  return isBadgeType(type)
    ? ja.complete.removeBadge[type]
    : ja.complete.missionSticker.remove(missionLabel(type))
}
