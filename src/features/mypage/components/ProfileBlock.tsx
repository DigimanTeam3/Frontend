import { useState } from 'react'
import { NameEditor } from '@/features/mypage/components/NameEditor'
import { ja } from '@/shared/i18n/ja'
import type { User } from '@/shared/types/me'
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
  // Remembers the URL that failed, so the initial shows instead of a broken picture.
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const photo = user.profileImage && user.profileImage !== failedUrl ? user.profileImage : null
  const initial = Array.from(user.nickname.trim())[0] ?? ''

  return (
    <div className="flex items-center gap-3.5">
      <div className="flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-exhibit-soft text-[22px] leading-[1.4] font-bold text-exhibit">
        {photo ? (
          <img
            src={photo}
            alt=""
            onError={() => setFailedUrl(user.profileImage)}
            className="size-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{initial}</span>
        )}
      </div>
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
  )
}
