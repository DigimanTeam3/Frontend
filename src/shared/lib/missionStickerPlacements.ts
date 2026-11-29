import { MISSION_STICKER_KINDS } from '@/shared/lib/missionSticker'
import { isMissionStickerKind, type StickerPlacement } from '@/shared/lib/stickers'

// TODO(api): PATCH /experience-cards/{cardId} keeps the places of the two badges only
// (`stickerPlacements` takes the types "participation" and "complete"). Until it takes the
// mission stickers too, their places are kept on this device: the card shows them here, and
// not on another phone.
const key = (cardId: number) => `digiman.card.missionStickers.${cardId}`

// The same range the server keeps for the badges.
const MIN = -0.5
const MAX = 1.5
const inRange = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= MIN && value <= MAX

/** The mission stickers among the placements of a card, one per kind. */
export function missionStickersOf(placements: StickerPlacement[]): StickerPlacement[] {
  return MISSION_STICKER_KINDS.flatMap((kind) => {
    const placement = placements.find((item) => item.type === kind)
    return placement ? [placement] : []
  })
}

/** Keeps the mission stickers of a card (an empty list too: "none on the card"). */
export function saveMissionStickers(cardId: number, placements: StickerPlacement[]) {
  try {
    localStorage.setItem(key(cardId), JSON.stringify(missionStickersOf(placements)))
  } catch {
    // Storage blocked or full: the stickers stay for this visit only (see stickerStore).
  }
}

/** The mission stickers kept for a card, checked. Empty when nothing was kept. */
export function readMissionStickers(cardId: number): StickerPlacement[] {
  let value: unknown
  try {
    value = JSON.parse(localStorage.getItem(key(cardId)) ?? 'null')
  } catch {
    // Storage blocked, or the stored text is broken.
    return []
  }
  if (!Array.isArray(value)) return []
  const placements = value.flatMap((entry: unknown): StickerPlacement[] => {
    if (typeof entry !== 'object' || entry === null) return []
    const { type, x, y } = entry as { type?: unknown; x?: unknown; y?: unknown }
    return isMissionStickerKind(type) && inRange(x) && inRange(y) ? [{ type, x, y }] : []
  })
  return missionStickersOf(placements)
}
