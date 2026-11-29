import { useState, type PointerEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useUpdateCardMutation } from '@/features/card/api'
import { StickerLayer } from '@/features/card/components/StickerLayer'
import { StickerTray } from '@/features/card/components/StickerTray'
import { useMissionsQuery } from '@/shared/api/missions'
import { earnedMissionStickers } from '@/shared/lib/missionSticker'
import { readMissionStickers, saveMissionStickers } from '@/shared/lib/missionStickerPlacements'
import { defaultPlacements, fromSavedPlacements, toSavedPlacements } from '@/shared/lib/stickers'
import { useStickerStore } from '@/shared/stores/stickerStore'
import { useStickerBoard } from '@/features/card/useStickerBoard'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { polaroidCardText } from '@/shared/lib/polaroidCardText'
import type { ExperienceCard } from '@/shared/types/card'
import { Button } from '@/shared/ui/Button'
import { PolaroidCard } from '@/shared/ui/PolaroidCard'

export interface CardCreatorProps {
  card: ExperienceCard
}

// The loaded screen (Figma: S13 カード生成): heading, the new card with its stickers, the sticker
// tray and the save button. Saving keeps the places of the two badges on the card, so the card
// detail (S14) and My Page show them on any device; the mission stickers are kept on this device
// (see missionStickerPlacements).
export function CardCreator({ card }: CardCreatorProps) {
  const navigate = useNavigate()
  // Opened from the card detail (S14) to arrange the stickers again: other heading, and saving
  // goes back to that screen.
  const rearranging = (useLocation().state as { rearrange?: unknown } | null)?.rearrange === true
  const { complete: copy } = ja
  const savePlacements = useStickerStore((state) => state.savePlacements)
  const { mutateAsync: updateCard, isPending: saving } = useUpdateCardMutation(card.id)
  const [saveFailed, setSaveFailed] = useState(false)
  // The stickers of the missions I did at this event go in the tray. Without the list (still
  // loading, or it failed) the tray has the two badges, as before.
  const missionsQuery = useMissionsQuery(card.eventId)
  const missionStickers = earnedMissionStickers(missionsQuery.data?.items ?? [])
  // What was arranged earlier in this session, else what the card keeps (both badges at their
  // Figma places when it keeps nothing) with the mission stickers kept on this device.
  const board = useStickerBoard(
    () =>
      useStickerStore.getState().placementsByCard[card.id] ?? [
        ...(fromSavedPlacements(card.stickerPlacements) ?? defaultPlacements()),
        ...readMissionStickers(card.id),
      ],
    missionStickers,
  )

  // A tap anywhere but on a sticker (or its remove button) ends the selection.
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest('[data-sticker-ui]')) return
    board.select(null)
  }

  const handleSave = async () => {
    savePlacements(card.id, board.placements)
    saveMissionStickers(card.id, board.placements)
    setSaveFailed(false)
    try {
      await updateCard({ stickerPlacements: toSavedPlacements(board.placements) })
      if (rearranging) {
        // Back to the card detail this screen was opened from: no second copy in the history.
        void navigate(-1)
        return
      }
      // justMade: on the card detail, going back then leads home (see CardDetailScreen).
      void navigate(paths.cardDetail(card.id), { replace: true, state: { justMade: true } })
    } catch {
      setSaveFailed(true)
    }
  }

  return (
    <div className="flex flex-1 flex-col" onPointerDown={handlePointerDown}>
      <div className="mt-4 flex flex-col items-center gap-0.5 text-center">
        <h1 className="text-[26px] leading-[1.4] font-bold text-ink">
          {rearranging ? copy.rearrangeTitle : copy.title}
        </h1>
        <p className="text-[13px] leading-normal font-medium text-gate-ink">
          {rearranging ? copy.rearrangeSubtitle : copy.subtitle}
        </p>
      </div>

      {/* Figma stage: the card is 283.5px of the 342px content width. The margin beside it is
          the room for stickers that hang over the edge. */}
      <div className="mx-auto mt-6 w-[82.9%] max-w-[283.5px]">
        <PolaroidCard {...polaroidCardText(card)} ref={board.cardRef}>
          <StickerLayer board={board} />
        </PolaroidCard>
      </div>

      <div className="mt-auto flex flex-col gap-6 pt-6">
        <StickerTray board={board} />
        {saveFailed && (
          <p
            role="alert"
            className="rounded-[10px] bg-danger/10 px-3 py-2.5 text-[13px] leading-[1.6] text-danger"
          >
            {copy.saveError}
          </p>
        )}
        {/* Figma S13 draws this button 54px high with 16px text. The `!` makes these win over the
            shared 52px / 15px size classes whatever their order in the stylesheet. */}
        <Button
          variant="accent"
          shape="pill"
          fullWidth
          className="h-[54px]! text-base!"
          disabled={saving}
          aria-busy={saving}
          onClick={() => void handleSave()}
        >
          {saving ? copy.saving : copy.save}
        </Button>
      </div>
    </div>
  )
}
