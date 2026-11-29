import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { useUpdateCardMutation } from '@/features/card/api'
import { ja } from '@/shared/i18n/ja'
import { apiErrorCode } from '@/shared/api/errors'
import type { ExperienceCard } from '@/shared/types/card'
import { Button } from '@/shared/ui/Button'
import { AlertIcon } from '@/shared/ui/icons/AlertIcon'

export interface MemoEditorProps {
  card: ExperienceCard
  onSaved: () => void
  onCancel: () => void
  /** What I wrote for a text mission of this event: offered as a start while the memo is empty. */
  suggestion?: string
}

// The counter shows text.length (UTF-16 units), which is what maxLength limits.
const MEMO_MAX_LENGTH = 500

type ErrorKey = keyof typeof ja.cardDetail.memoErrors

// The memo of the card as a form (S14, after "メモを編集"): textarea with a counter, save and
// cancel. A failed save keeps the text for another try.
export function MemoEditor({ card, onSaved, onCancel, suggestion }: MemoEditorProps) {
  const { cardDetail: copy } = ja
  const textId = useId()
  const counterId = useId()
  const field = useRef<HTMLTextAreaElement>(null)
  const update = useUpdateCardMutation(card.id)
  const [text, setText] = useState(card.memo)

  const saving = update.isPending
  const errorKey: ErrorKey | null = !update.isError
    ? null
    : apiErrorCode(update.error) === 'VALIDATION_ERROR'
      ? 'VALIDATION_ERROR'
      : 'UNKNOWN'

  // The form replaces the memo text: writing goes on at the end of what is there.
  useEffect(() => {
    const textarea = field.current
    if (!textarea) return
    textarea.focus()
    textarea.setSelectionRange(textarea.value.length, textarea.value.length)
  }, [])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (saving) return
    // An emptied memo is removed: the server takes an empty text for that (and refuses null).
    update.mutate({ memo: text.trim() }, { onSuccess: onSaved })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-1.5 py-3">
      <label htmlFor={textId} className="text-[13px] leading-normal text-gate-ink">
        {copy.memoLabel}
      </label>
      {/* 16px text: iOS Safari zooms the page when a focused field is smaller. */}
      <textarea
        ref={field}
        id={textId}
        value={text}
        onChange={(event) => {
          setText(event.target.value)
          // The message of the last try no longer fits once the text changes.
          if (update.isError) update.reset()
        }}
        maxLength={MEMO_MAX_LENGTH}
        aria-describedby={counterId}
        readOnly={saving}
        className="h-[120px] w-full resize-none rounded-[10px] border-[1.5px] border-line bg-surface px-3.5 py-3 text-base leading-[1.65] text-ink outline-none focus:border-ink"
      />
      <p id={counterId} className="text-xs leading-normal text-ink-faint">
        {copy.memoCounter(text.length, MEMO_MAX_LENGTH)}
      </p>
      {suggestion && text.trim() === '' && (
        <button
          type="button"
          onClick={() => {
            setText(suggestion.slice(0, MEMO_MAX_LENGTH))
            field.current?.focus()
          }}
          className="self-start rounded-full border border-gate px-3 py-1.5 text-xs leading-normal font-bold text-gate-ink"
        >
          {copy.useMissionText}
        </button>
      )}
      {errorKey && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-[10px] bg-danger/10 px-3.5 py-3 text-[13px] leading-[1.6] text-ink"
        >
          <AlertIcon className="size-5 shrink-0 text-danger" />
          <span className="min-w-0">{copy.memoErrors[errorKey]}</span>
        </p>
      )}
      <div className="flex gap-2.5 pt-1.5">
        <Button
          variant="ghost"
          size="sm"
          shape="pill"
          className="flex-1"
          disabled={saving}
          onClick={onCancel}
        >
          {copy.cancelMemo}
        </Button>
        <Button
          type="submit"
          variant="accent"
          size="sm"
          shape="pill"
          className="flex-1"
          disabled={saving}
          aria-busy={saving}
        >
          {saving ? copy.savingMemo : copy.saveMemo}
        </Button>
      </div>
    </form>
  )
}
