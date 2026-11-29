import { useId, useState, type FormEvent } from 'react'
import { useUpdateProfileMutation } from '@/features/mypage/api'
import { ja } from '@/shared/i18n/ja'

export interface BioEditorProps {
  /** The self-introduction as it is now ('' when there is none). */
  bio: string
  /** Saved or cancelled: back to the plain text. */
  onClose: () => void
}

// Shorter than what PATCH /me takes as `bio` (300): it is read in a small box on the companion
// ticket.
const BIO_MAX_LENGTH = 200

// My self-introduction as a small form (S15 profile): what I like, in a few lines. It can be
// saved empty, which removes it. A failed save keeps the text for another try.
export function BioEditor({ bio, onClose }: BioEditorProps) {
  const copy = ja.myPage.profile
  const inputId = useId()
  const errorId = useId()
  const update = useUpdateProfileMutation()
  const [text, setText] = useState(bio)
  const trimmed = text.trim()
  const saving = update.isPending

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (saving) return
    // Nothing changed: no request.
    if (trimmed === bio.trim()) {
      onClose()
      return
    }
    update.mutate({ bio: trimmed }, { onSuccess: onClose })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-xs leading-normal font-bold text-ink-muted">
        {copy.bioLabel}
      </label>
      <textarea
        id={inputId}
        autoFocus
        rows={3}
        value={text}
        maxLength={BIO_MAX_LENGTH}
        placeholder={copy.bioPlaceholder}
        aria-invalid={update.isError}
        aria-describedby={update.isError ? errorId : undefined}
        onChange={(event) => setText(event.target.value)}
        className="w-full resize-none rounded-[10px] border border-line bg-surface px-3 py-2.5 text-base leading-normal text-ink outline-offset-2 outline-gate placeholder:text-ink-faint focus-visible:outline-2"
      />
      {update.isError && (
        <p id={errorId} role="alert" className="text-[13px] leading-[1.6] text-danger">
          {copy.errors.UNKNOWN}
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
          disabled={saving}
          aria-busy={saving}
          className="h-10 flex-1 rounded-[10px] bg-primary text-[13px] leading-normal font-bold text-surface disabled:opacity-40"
        >
          {saving ? copy.saving : copy.save}
        </button>
      </div>
    </form>
  )
}
