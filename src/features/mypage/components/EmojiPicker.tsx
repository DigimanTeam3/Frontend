import { useId } from 'react'
import { useUpdateProfileMutation } from '@/features/mypage/api'
import { ja } from '@/shared/i18n/ja'

export interface EmojiPickerProps {
  /** The emoji on my avatar now; null: none. */
  emoji: string | null
  /** Saved or cancelled: back to the profile. */
  onClose: () => void
}

// The fixed set: the emoji that have a name in the texts.
const AVATAR_EMOJIS = Object.keys(ja.avatarEmoji.names)

// An emoji as my avatar instead of a photo (S15 profile): a tap on one saves it, and the one in
// use can be taken off again. A failed save keeps the picker open for another try.
export function EmojiPicker({ emoji, onClose }: EmojiPickerProps) {
  const copy = ja.myPage.profile
  const names: Record<string, string> = ja.avatarEmoji.names
  const titleId = useId()
  const update = useUpdateProfileMutation()
  const saving = update.isPending
  // The focus goes into the picker: to the emoji in use, else to the first one.
  const focused = Math.max(0, AVATAR_EMOJIS.indexOf(emoji ?? ''))

  const save = (next: string | null) => {
    if (saving) return
    // Nothing changed: no request.
    if (next === emoji) {
      onClose()
      return
    }
    update.mutate({ avatarEmoji: next }, { onSuccess: onClose })
  }

  return (
    <div
      role="group"
      aria-labelledby={titleId}
      aria-busy={saving}
      className="flex flex-col gap-3 rounded-[14px] bg-surface px-4 py-3"
    >
      <p id={titleId} className="text-[13px] leading-[1.6] font-bold text-ink">
        {copy.emojiTitle}
      </p>
      <ul className="grid grid-cols-4 gap-2">
        {AVATAR_EMOJIS.map((item, index) => (
          <li key={item}>
            <button
              type="button"
              autoFocus={index === focused}
              aria-label={names[item]}
              aria-pressed={item === emoji}
              disabled={saving}
              onClick={() => save(item)}
              className="flex h-11 w-full items-center justify-center rounded-[10px] border border-line text-2xl leading-none disabled:opacity-50 aria-pressed:border-primary aria-pressed:bg-exhibit-soft"
            >
              <span aria-hidden="true">{item}</span>
            </button>
          </li>
        ))}
      </ul>
      {update.isError && (
        <p role="alert" className="text-[13px] leading-[1.6] text-danger">
          {copy.errors.UNKNOWN}
        </p>
      )}
      <div className="flex gap-2">
        {emoji && (
          <button
            type="button"
            disabled={saving}
            onClick={() => save(null)}
            className="h-11 flex-1 rounded-[10px] border border-line text-[13px] leading-normal font-bold text-ink disabled:opacity-50"
          >
            {copy.emojiRemove}
          </button>
        )}
        <button
          type="button"
          disabled={saving}
          onClick={onClose}
          className="h-11 flex-1 rounded-[10px] border border-line text-[13px] leading-normal font-bold text-ink disabled:opacity-50"
        >
          {copy.cancel}
        </button>
      </div>
    </div>
  )
}
