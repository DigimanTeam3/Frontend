import { useMemo, useRef, useState, type ChangeEvent } from 'react'
import { flushSync } from 'react-dom'
import { Link, useLocation } from 'react-router'
import { useUpdateCardMutation } from '@/features/card/api'
import { CardInfo } from '@/features/card/components/CardInfo'
import { ShareImagePreview } from '@/features/card/components/ShareImagePreview'
import { CardStickers } from '@/shared/ui/CardStickers'
import { missionStickersOf, readMissionStickers } from '@/shared/lib/missionStickerPlacements'
import { detailStickers, fromSavedPlacements } from '@/shared/lib/stickers'
import { useStickerStore } from '@/shared/stores/stickerStore'
import { useShareCard } from '@/features/card/useShareCard'
import { uploadImage } from '@/shared/api/uploadImage'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { polaroidCardText } from '@/shared/lib/polaroidCardText'
import type { ExperienceCard } from '@/shared/types/card'
import { buttonClassName } from '@/shared/ui/buttonStyles'
import { PolaroidCard } from '@/shared/ui/PolaroidCard'
import { Toast } from '@/shared/ui/Toast'

export interface CardDetailProps {
  card: ExperienceCard
  /** The cards beside this one in my collection (newer / older), when there are any. */
  newerCardId?: number
  olderCardId?: number
}

// Figma S14 draws the action buttons 54px high with 16px text. The `!` makes these win over the
// shared 52px / 15px size classes whatever their order in the stylesheet.
const ACTION_SIZE = 'h-[54px]! flex-1 text-base!'

// The loaded screen (Figma: S14 カード詳細): the saved card with its stickers, the two buttons
// under it (another photo, the sticker arrangement again), the info list with the memo (edited
// with the pencil in its row), and the actions: home and share.
export function CardDetail({ card, newerCardId, olderCardId }: CardDetailProps) {
  // Kept on the links to the other cards: right after a card is made (justMade), going back
  // from any of them still leads home.
  const location = useLocation()
  const { cardDetail: copy } = ja
  // What was arranged on the completion screen in this session, else what the card keeps, else
  // the Figma places. The mission stickers: from this session, else as kept on this device.
  const arranged = useStickerStore((state) => state.placementsByCard[card.id])
  const keptMissionStickers = useMemo(() => readMissionStickers(card.id), [card.id])
  const stickers = detailStickers(
    arranged ?? fromSavedPlacements(card.stickerPlacements),
    arranged ? missionStickersOf(arranged) : keptMissionStickers,
  )
  const [editing, setEditing] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const editButton = useRef<HTMLButtonElement>(null)
  const shareButton = useRef<HTMLButtonElement>(null)
  const { share, save, preparing, previewUrl, closePreview } = useShareCard(
    card,
    stickers,
    setToast,
  )
  // Another photo for the card: picked, shrunk and uploaded like a mission photo, then set on
  // the card. Until both steps are done the card keeps its photo.
  const photoInput = useRef<HTMLInputElement>(null)
  const { mutateAsync: updateCard } = useUpdateCardMutation(card.id)
  const [photoBusy, setPhotoBusy] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)

  const changePhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    // Emptied, so picking the same file again is a change too.
    event.target.value = ''
    if (!file || photoBusy) return
    setPhotoBusy(true)
    setPhotoFailed(false)
    try {
      const image = await uploadImage(file)
      await updateCard({ userImage: image.url })
      setToast(copy.photoChanged)
    } catch {
      setPhotoFailed(true)
    } finally {
      setPhotoBusy(false)
    }
  }

  const closeEditor = () => {
    // Rendered at once: the edit button is back by this, so the focus returns to it.
    flushSync(() => setEditing(false))
    editButton.current?.focus({ preventScroll: true })
  }

  const closeSharePreview = () => {
    // Back to the button that opened the overlay.
    flushSync(closePreview)
    shareButton.current?.focus({ preventScroll: true })
  }

  return (
    <div className="flex flex-1 flex-col">
      <h1 className="sr-only">{copy.title}</h1>

      {/* Stretched over the page padding and clipped there: a sticker arranged at the very edge
          of the card would reach past the screen and make the page scroll sideways. The padding
          is the layout's gutter token, or the 16px of the layout that has no token yet. */}
      {(newerCardId !== undefined || olderCardId !== undefined) && (
        // My collection, one card at a time. `replace`: going back still leaves the cards.
        <nav aria-label={copy.otherCards} className="flex items-center justify-between pt-2">
          {newerCardId !== undefined ? (
            <Link
              to={paths.cardDetail(newerCardId)}
              replace
              state={location.state}
              className="-ml-2 px-2 py-2 text-[13px] leading-normal font-bold text-gate-ink"
            >
              {copy.newerCard}
            </Link>
          ) : (
            <span />
          )}
          {olderCardId !== undefined && (
            <Link
              to={paths.cardDetail(olderCardId)}
              replace
              state={location.state}
              className="-mr-2 px-2 py-2 text-[13px] leading-normal font-bold text-gate-ink"
            >
              {copy.olderCard}
            </Link>
          )}
        </nav>
      )}
      <div className="-mx-[var(--spacing-gutter,16px)] overflow-x-clip px-[var(--spacing-gutter,16px)] pt-6">
        <div className="mx-auto w-full max-w-[310px]">
          <PolaroidCard {...polaroidCardText(card)}>
            <CardStickers stickers={stickers} />
          </PolaroidCard>
        </div>
      </div>

      {/* Under the card: another photo, and the arrangement (S13) for this card again
          (`rearrange` tells that screen to come back here after saving instead of starting the
          "card made" ending again). While the memo is edited both stay in place but cannot be
          used: leaving would drop the unsaved memo. */}
      <div
        className={`mt-4 flex flex-wrap justify-center gap-2 ${
          editing ? 'pointer-events-none opacity-40' : ''
        }`}
      >
        <input
          ref={photoInput}
          type="file"
          accept="image/*"
          onChange={(event) => void changePhoto(event)}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
        />
        <button
          type="button"
          disabled={editing || photoBusy}
          aria-busy={photoBusy}
          onClick={() => photoInput.current?.click()}
          className={buttonClassName({ variant: 'accentOutline', size: 'sm', shape: 'pill' })}
        >
          {photoBusy ? copy.photoChanging : copy.changePhoto}
        </button>
        <Link
          to={paths.complete(card.eventId)}
          state={{ rearrange: true }}
          aria-disabled={editing}
          tabIndex={editing ? -1 : undefined}
          className={buttonClassName({ variant: 'accentOutline', size: 'sm', shape: 'pill' })}
        >
          {copy.rearrangeStickers}
        </Link>
        <button
          type="button"
          disabled={editing || preparing}
          onClick={save}
          className={buttonClassName({ variant: 'accentOutline', size: 'sm', shape: 'pill' })}
        >
          {copy.saveImage}
        </button>
      </div>
      {photoFailed && (
        <p
          role="alert"
          className="mt-3 rounded-[10px] bg-danger/10 px-3 py-2.5 text-[13px] leading-[1.6] text-danger"
        >
          {copy.photoFailed}
        </p>
      )}

      <div className="mt-4">
        <CardInfo
          card={card}
          editing={editing}
          onEdit={() => setEditing(true)}
          editButtonRef={editButton}
          onMemoSaved={() => {
            closeEditor()
            setToast(copy.memoSaved)
          }}
          onEditCancel={closeEditor}
        />
      </div>

      {/* The editor has its own buttons. */}
      {!editing && (
        <div className="mt-auto flex gap-2.5 pt-[26px]">
          <Link
            to={paths.home()}
            className={`${buttonClassName({ variant: 'accentOutline', shape: 'pill' })} ${ACTION_SIZE}`}
          >
            {copy.toHome}
          </Link>
          {/* A plain button with the shared look: it needs the ref. */}
          <button
            type="button"
            ref={shareButton}
            onClick={share}
            disabled={preparing}
            aria-busy={preparing}
            className={`${buttonClassName({ variant: 'accent', shape: 'pill' })} ${ACTION_SIZE}`}
          >
            {preparing ? copy.sharePreparing : copy.share}
          </button>
        </div>
      )}

      {previewUrl && <ShareImagePreview imageUrl={previewUrl} onClose={closeSharePreview} />}
      <Toast message={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
