import { useState } from 'react'
import { formatTime } from '@/shared/i18n/format'
import { ja } from '@/shared/i18n/ja'
import { shortDay } from '@/features/partner-report/lib/period'
import type { MissionPhoto } from '@/features/partner-report/types'

export interface MissionPhotoGridProps {
  photos: MissionPhoto[]
}

// Photos shown before "show more": three rows of three.
const FIRST_COUNT = 9

// Photos visitors handed in for missions, newest first. No visitor names: mission and time only.
export function MissionPhotoGrid({ photos }: MissionPhotoGridProps) {
  const copy = ja.partnerReport.photos
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? photos : photos.slice(0, FIRST_COUNT)
  const hidden = photos.length - FIRST_COUNT

  return (
    <section className="flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-[15px] font-bold text-ink">{copy.title}</h2>
        <p className="text-xs leading-normal text-ink-muted">{copy.lead}</p>
      </div>
      {photos.length === 0 ? (
        <p className="text-[13px] text-ink-muted">{copy.empty}</p>
      ) : (
        <>
          <ul className="grid grid-cols-3 gap-2">
            {shown.map((photo) => (
              <li key={photo.photoId} className="flex min-w-0 flex-col gap-1">
                <img
                  src={photo.imageUrl}
                  alt={copy.alt(photo.missionTitleJa)}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full rounded-[10px] bg-surface-2 object-cover"
                />
                <p className="truncate text-[10px] leading-snug text-ink-muted">
                  {photo.missionTitleJa}
                </p>
                <p className="-mt-1 font-mono text-[10px] leading-snug text-ink-faint">
                  {shortDay(photo.submittedAt.slice(0, 10))} {formatTime(photo.submittedAt)}
                </p>
              </li>
            ))}
          </ul>
          {hidden > 0 && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="h-10 rounded-[10px] border border-line text-[13px] font-bold text-ink active:bg-ink/5"
            >
              {expanded ? copy.less : copy.more(hidden)}
            </button>
          )}
        </>
      )}
    </section>
  )
}
