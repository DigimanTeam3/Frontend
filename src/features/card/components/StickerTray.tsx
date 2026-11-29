import { useRef, type MouseEvent, type PointerEvent } from 'react'
import { DRAG_THRESHOLD_PX, type StickerBoard } from '@/features/card/useStickerBoard'
import { ja } from '@/shared/i18n/ja'
import { placeStickerLabel, usedStickerLabel } from '@/shared/lib/stickerName'
import { defaultPlacements, isBadgeType, type StickerType } from '@/shared/lib/stickers'
import { StickerArt } from '@/shared/ui/StickerFace'

export interface StickerTrayProps {
  board: StickerBoard
}

// Figma: the tray badges are 39.68px wide. A mission sticker has its white edge inside its box,
// so it gets a wider box to look as big.
const TRAY_BADGE = 'w-[46px] shrink-0'
const TRAY_MISSION_STICKER = 'w-[46px] shrink-0'
// A click this soon after a drag ended is the tail of that drag, not a tap.
const CLICK_AFTER_DRAG_MS = 400

// Sticker tray under the card (Figma: S13 badge tray): the two badges, then the stickers of the
// missions I did at this event. With mission stickers the title takes the first line and the
// stickers the next, so four or more of them still fit a narrow phone.
export function StickerTray({ board }: StickerTrayProps) {
  const { complete: copy } = ja
  const hasMissionStickers = board.types.some((type) => !isBadgeType(type))

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-[20px] bg-surface px-4 py-2.5">
      <div
        className={`flex min-w-0 flex-col gap-0.5 ${hasMissionStickers ? 'basis-full' : 'flex-1'}`}
      >
        <p className="text-[13px] leading-normal font-bold text-ink">{copy.trayTitle}</p>
        <p className="text-[11px] leading-normal text-gate-ink">{copy.trayHint}</p>
      </div>
      {board.types.map((type) => (
        <TrayBadge key={type} type={type} board={board} />
      ))}
      {/* Pushed to the end of its line: the way out of an arrangement that went wrong. */}
      <button
        type="button"
        onClick={() => board.reset(defaultPlacements())}
        className="-mr-2 ml-auto shrink-0 px-2 py-2 text-xs leading-normal font-bold text-ink-muted underline underline-offset-4"
      >
        {copy.resetStickers}
      </button>
    </div>
  )
}

interface TrayDrag {
  pointerId: number
  startX: number
  startY: number
  dragging: boolean
}

// A badge I have: tap (or Enter / Space) puts it on the card at its default place, dragging
// carries it there. While it is on the card it is dimmed and disabled.
function TrayBadge({ type, board }: { type: StickerType; board: StickerBoard }) {
  const used = board.placements.some((placement) => placement.type === type)
  // Dimmed while it is carried too, but not disabled: a disabled button would lose the drag.
  const carried = board.ghost?.type === type
  const drag = useRef<TrayDrag | null>(null)
  const dragEndedAt = useRef(Number.NEGATIVE_INFINITY)

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    // Some browsers send pointer events to a disabled button too.
    if (used || event.button !== 0) return
    // Captured, so the drag goes on when the pointer leaves the tray.
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dragging: false,
    }
  }

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const active = drag.current
    if (!active || active.pointerId !== event.pointerId) return
    if (!active.dragging) {
      const distance = Math.hypot(event.clientX - active.startX, event.clientY - active.startY)
      if (distance < DRAG_THRESHOLD_PX) return
      active.dragging = true
    }
    board.dragFromTray(type, board.pointAt(event.clientX, event.clientY))
  }

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    const active = drag.current
    if (!active || active.pointerId !== event.pointerId) return
    drag.current = null
    // A press that never moved is a tap: the click that follows places the badge.
    if (!active.dragging) return
    dragEndedAt.current = event.timeStamp
    board.dropFromTray(type, board.pointAt(event.clientX, event.clientY))
  }

  const handlePointerCancel = (event: PointerEvent<HTMLButtonElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return
    drag.current = null
    board.dragFromTray(type, null)
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    // Browsers send a click after the pointerup of a drag; a drop beside the card must not
    // place the badge after all.
    if (event.timeStamp - dragEndedAt.current < CLICK_AFTER_DRAG_MS) return
    board.place(type)
  }

  return (
    // touch-none: dragging a badge never scrolls or refreshes the page.
    <button
      type="button"
      ref={board.trayButtonRef(type)}
      disabled={used}
      aria-label={used ? usedStickerLabel(type) : placeStickerLabel(type)}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className={`${isBadgeType(type) ? TRAY_BADGE : TRAY_MISSION_STICKER} cursor-grab touch-none rounded-full outline-offset-2 outline-gate transition-opacity select-none focus-visible:outline-2 disabled:cursor-default ${
        used || carried ? 'opacity-35' : ''
      }`}
    >
      <StickerArt type={type} />
    </button>
  )
}
