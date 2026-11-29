import { RequiredTag } from '@/features/mission/components/RequiredTag'
import { ja } from '@/shared/i18n/ja'
import { missionStickerKind } from '@/shared/lib/missionSticker'
import type { Mission } from '@/shared/types/mission'
import { MissionSticker } from '@/shared/ui/MissionSticker'

export interface MissionHeaderProps {
  mission: Mission
  /** Place of the mission in the event's list (by sortOrder), starting at 1. */
  position: number
}

// Top block of the submit screen (Figma: S12 header): tag row, title and description, and beside
// them the sticker of the mission: faded until I submit, in colour once it is mine.
export function MissionHeader({ mission, position }: MissionHeaderProps) {
  const description = mission.descriptionJa ?? mission.description
  const { missionSticker: stickerCopy } = ja
  const stickerKind = missionStickerKind(mission)
  const earned = mission.mySubmission !== null
  const stickerLabel = stickerCopy.face[stickerKind].label

  return (
    <div className="flex items-start gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {/* The heading comes first for screen readers; the tag row is drawn above it. */}
        <h1
          lang={mission.titleJa === null ? 'ko' : undefined}
          className="text-[22px] leading-[1.4] font-bold break-words text-ink"
        >
          {mission.titleJa ?? mission.title}
        </h1>
        <p className="order-first flex items-center gap-1.5">
          {mission.required && <RequiredTag />}
          <span className="font-mono text-[11px] leading-[1.4] font-medium tracking-[0.08em] text-ink-faint">
            {ja.missionSubmit.number(position)}
          </span>
        </p>
        {description && (
          <p
            lang={mission.descriptionJa === null ? 'ko' : undefined}
            className="text-[13px] leading-[1.6] break-words text-ink-muted"
          >
            {description}
          </p>
        )}
      </div>
      {/* One picture with its caption: read as one sentence. */}
      <p
        role="img"
        aria-label={
          earned ? stickerCopy.earnedLabel(stickerLabel) : stickerCopy.toEarnLabel(stickerLabel)
        }
        className="flex w-[76px] shrink-0 flex-col items-center gap-0.5"
      >
        <MissionSticker kind={stickerKind} locked={!earned} />
        <span
          className={`text-[10px] leading-normal font-bold whitespace-nowrap ${
            earned ? 'text-gate-ink' : 'text-ink-muted'
          }`}
        >
          {earned ? stickerCopy.earned : stickerCopy.toEarn}
        </span>
      </p>
    </div>
  )
}
