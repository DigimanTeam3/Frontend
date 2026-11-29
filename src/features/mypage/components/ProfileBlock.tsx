import { useId, useState, type ChangeEvent } from 'react'
import { useUpdateProfileMutation } from '@/features/mypage/api'
import { BioEditor } from '@/features/mypage/components/BioEditor'
import { EmojiPicker } from '@/features/mypage/components/EmojiPicker'
import { NameEditor } from '@/features/mypage/components/NameEditor'
import { uploadImage } from '@/shared/api/uploadImage'
import { ja } from '@/shared/i18n/ja'
import type { User } from '@/shared/types/me'
import { EmojiAvatar } from '@/shared/ui/EmojiAvatar'
import { PenIcon } from '@/shared/ui/icons/PenIcon'

export interface ProfileBlockProps {
  user: User
}

// Avatar, nickname and how the user is logged in (Figma: S15 profile). The nickname is the h1;
// the pencil beside it turns it into a form.
export function ProfileBlock({ user }: ProfileBlockProps) {
  const [editing, setEditing] = useState(false)
  // Back from the form: the focus returns to the pencil.
  const [cameBack, setCameBack] = useState(false)
  const [editingBio, setEditingBio] = useState(false)
  const bio = user.bio?.trim() ?? ''
  // Remembers the URL that failed, so the initial shows instead of a broken picture.
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const photo = user.profileImage && user.profileImage !== failedUrl ? user.profileImage : null
  const initial = Array.from(user.nickname.trim())[0] ?? ''
  // An emoji instead of a photo: drawn before the photo. Missing in the answer: none.
  const emoji = user.avatarEmoji || null
  const [pickingEmoji, setPickingEmoji] = useState(false)
  // Back from the picker: the focus returns to its button.
  const [emojiCameBack, setEmojiCameBack] = useState(false)
  // Another profile photo: picked from the phone, uploaded, then saved on the profile.
  const photoInputId = useId()
  const update = useUpdateProfileMutation()
  const [photoBusy, setPhotoBusy] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)

  const changePhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    // The same file can be picked again after a failure.
    event.target.value = ''
    if (!file || photoBusy) return
    setPhotoBusy(true)
    setPhotoFailed(false)
    try {
      const image = await uploadImage(file)
      // A new photo takes the emoji off, or the emoji would still cover it.
      await update.mutateAsync({ pictureUrl: image.url, ...(emoji ? { avatarEmoji: null } : {}) })
    } catch {
      setPhotoFailed(true)
    } finally {
      setPhotoBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3.5">
        {/* The avatar is the button for another photo: the pencil mark on it says so. */}
        <label
          htmlFor={photoInputId}
          aria-busy={photoBusy}
          className={`relative shrink-0 rounded-full outline-offset-2 outline-gate has-focus-visible:outline-2 ${photoBusy ? 'opacity-60' : ''}`}
        >
          <span className="flex size-[72px] items-center justify-center overflow-hidden rounded-full bg-exhibit-soft text-[22px] leading-[1.4] font-bold text-exhibit">
            {emoji ? (
              <EmojiAvatar emoji={emoji} className="size-full text-[40px]" />
            ) : photo ? (
              <img
                src={photo}
                alt=""
                onError={() => setFailedUrl(user.profileImage)}
                className="size-full object-cover"
              />
            ) : (
              <span aria-hidden="true">{initial}</span>
            )}
          </span>
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -bottom-0.5 flex size-6 items-center justify-center rounded-full border border-line bg-surface text-ink-muted"
          >
            <PenIcon className="size-3" />
          </span>
          <span className="sr-only">
            {photoBusy ? ja.myPage.profile.photoChanging : ja.myPage.profile.changePhoto}
          </span>
          <input
            id={photoInputId}
            type="file"
            accept="image/*"
            disabled={photoBusy}
            onChange={(event) => void changePhoto(event)}
            className="sr-only"
          />
        </label>
        {editing ? (
          <>
            {/* The screen keeps its heading while the name is a form. */}
            <h1 className="sr-only">{user.nickname}</h1>
            <NameEditor
              name={user.nickname}
              onClose={() => {
                setCameBack(true)
                setEditing(false)
              }}
            />
          </>
        ) : (
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <div className="flex items-start gap-1">
              <h1 className="min-w-0 text-[22px] leading-[1.4] font-bold break-words text-ink">
                {user.nickname}
              </h1>
              {/* 44px touch area around the 18px icon, without making the line taller. */}
              <button
                type="button"
                autoFocus={cameBack}
                aria-label={ja.myPage.profile.editName}
                onClick={() => setEditing(true)}
                className="-my-1.5 flex size-11 shrink-0 items-center justify-center rounded-full text-ink-muted"
              >
                <PenIcon className="size-[18px]" />
              </button>
            </div>
            <p className="flex items-center gap-1 text-xs leading-normal text-ink-muted">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-line-brand" />
              {ja.myPage.loginStatus[user.provider]}
            </p>
          </div>
        )}
      </div>
      {photoFailed && (
        <p role="alert" className="text-[13px] leading-[1.6] text-danger">
          {ja.myPage.profile.photoFailed}
        </p>
      )}
      {/* An emoji instead of a photo: picked from a fixed set, and taken off again, here. */}
      {pickingEmoji ? (
        <EmojiPicker
          emoji={emoji}
          onClose={() => {
            setEmojiCameBack(true)
            setPickingEmoji(false)
          }}
        />
      ) : (
        <button
          type="button"
          autoFocus={emojiCameBack}
          disabled={photoBusy}
          onClick={() => setPickingEmoji(true)}
          className="-my-1.5 flex min-h-11 items-center self-start text-[13px] leading-[1.6] text-ink-muted underline underline-offset-2 disabled:opacity-50"
        >
          {emoji ? ja.myPage.profile.emojiChange : ja.myPage.profile.emojiAdd}
        </button>
      )}
      {/* My self-introduction (what I like), under the name: written and changed here. */}
      {editingBio ? (
        <BioEditor bio={bio} onClose={() => setEditingBio(false)} />
      ) : bio ? (
        <div className="flex items-start gap-1 rounded-[14px] bg-surface px-4 py-3">
          <p className="min-w-0 flex-1 text-[13px] leading-[1.6] break-words whitespace-pre-line text-ink">
            {bio}
          </p>
          <button
            type="button"
            aria-label={ja.myPage.profile.editBio}
            onClick={() => setEditingBio(true)}
            className="-my-2 -mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-ink-muted"
          >
            <PenIcon className="size-[18px]" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setEditingBio(true)}
          className="rounded-[14px] border border-dashed border-line px-4 py-3 text-left text-[13px] leading-[1.6] text-ink-muted"
        >
          {ja.myPage.profile.bioAdd}
        </button>
      )}
    </div>
  )
}
