import { useId, useState, type FormEvent } from 'react'
import { useUpdateProfileMutation } from '@/features/mypage/api'
import { ja } from '@/shared/i18n/ja'
import { apiErrorCode } from '@/shared/api/errors'

export interface NameEditorProps {
  /** The name as it is now. */
  name: string
  /** Saved or cancelled: back to the plain name. */
  onClose: () => void
}

// What PATCH /me takes as `displayName`.
const NAME_MAX_LENGTH = 50

// My display name as a small form (S15 profile, after the pencil): one line, save and cancel.
// A failed save keeps the text for another try.
export function NameEditor({ name, onClose }: NameEditorProps) {
  const copy = ja.myPage.profile
  const inputId = useId()
  const errorId = useId()
  const update = useUpdateProfileMutation()
  const [text, setText] = useState(name)
  const trimmed = text.trim()
  const saving = update.isPending

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (saving || trimmed.length === 0) return
    // Nothing changed: no request.
    if (trimmed === name) {
      onClose()
      return
    }
    update.mutate({ displayName: trimmed }, { onSuccess: onClose })
  }

  const errorText = update.isError
    ? apiErrorCode(update.error) === 'VALIDATION_ERROR'
      ? copy.errors.VALIDATION_ERROR
      : copy.errors.UNKNOWN
    : null

  return (
    <form onSubmit={handleSubmit} className="flex min-w-0 flex-1 flex-col gap-2">
      <label htmlFor={inputId} className="text-xs leading-normal font-bold text-ink-muted">
        {copy.nameLabel}
      </label>
      <input
        id={inputId}
        type="text"
        autoFocus
        value={text}
        maxLength={NAME_MAX_LENGTH}
        autoComplete="nickname"
        enterKeyHint="done"
        aria-invalid={errorText !== null}
        aria-describedby={errorText ? errorId : undefined}
        onChange={(event) => setText(event.target.value)}
        className="h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-base leading-normal text-ink outline-offset-2 outline-gate focus-visible:outline-2"
      />
      {errorText && (
        <p id={errorId} role="alert" className="text-[13px] leading-[1.6] text-danger">
          {errorText}
        </p>
      )}
      <div className="flex gap-2">
        <button
          type="button"
          disabled={saving}
          onClick={onClose}
          className="h-10 flex-1 rounded-[10px] border border-line text-[13px] leading-normal font-bold text-ink disabled:opacity-50"
        >
          {copy.cancel}
        </button>
        <button
          type="submit"
          disabled={saving || trimmed.length === 0}
          aria-busy={saving}
          className="h-10 flex-1 rounded-[10px] bg-primary text-[13px] leading-normal font-bold text-surface disabled:opacity-40"
        >
          {saving ? copy.saving : copy.save}
        </button>
      </div>
    </form>
  )
}
