import { Link } from 'react-router'
import { RequiredTag } from '@/features/mission/components/RequiredTag'
import { ja } from '@/shared/i18n/ja'
import { missionStickerKind } from '@/shared/lib/missionSticker'
import { paths } from '@/shared/lib/paths'
import type { Mission } from '@/shared/types/mission'
import { CheckIcon } from '@/shared/ui/icons/CheckIcon'
import { ChevronRightIcon } from '@/shared/ui/icons/ChevronRightIcon'
import { LockIcon } from '@/shared/ui/icons/LockIcon'
import { MissionSticker } from '@/shared/ui/MissionSticker'

export interface MissionItemProps {
  mission: Mission
  /** My check-in has not passed yet: the row is shown locked and cannot be opened. */
  locked: boolean
}

const ROW = 'flex items-center gap-3 rounded-[14px] border p-3.5'

// One mission row (Figma: MissionItem). Three states: locked (before the check-in), todo and
// done. A submission is approved at once, so there is no "in review" state. The row shows the
// sticker of the mission: faded while it is to do, in colour with a check once it is mine.
export function MissionItem({ mission, locked }: MissionItemProps) {
  const { status } = ja.mission
  const done = mission.mySubmission !== null
  const title = mission.titleJa ?? mission.title

  let statusText: string = status.locked
  if (!locked) {
    if (done) statusText = mission.required ? status.done : status.doneOptional
    else statusText = mission.required ? status.todo : status.todoOptional
  }
  // What the mission asks for (a photo or a few words), so it is known before opening it.
  const kindText = ja.mission.kind[mission.verificationMethod]

  const content = (
    <>
      {locked ? (
        <span className="flex size-12 shrink-0 items-center justify-center text-ink-faint">
          <LockIcon />
        </span>
      ) : (
        // The status text beside it says the same, so the picture is not read out.
        <span className="relative size-12 shrink-0">
          <MissionSticker kind={missionStickerKind(mission)} locked={!done} />
          {done && (
            <span className="absolute -right-0.5 -bottom-0.5 flex size-[18px] items-center justify-center rounded-full bg-gate-ink text-surface ring-2 ring-surface">
              <CheckIcon className="size-3" />
            </span>
          )}
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-1.5">
          <span
            lang={mission.titleJa === null ? 'ko' : undefined}
            className={`min-w-0 truncate text-base leading-normal font-bold ${
              locked ? 'text-ink-faint' : 'text-ink'
            }`}
          >
            {title}
          </span>
          {mission.required && <RequiredTag />}
        </span>
        <span
          className={`text-xs leading-normal ${
            locked ? 'text-ink-faint' : done ? 'text-gate-ink' : 'text-ink-muted'
          }`}
        >
          {ja.mission.statusWithKind(statusText, kindText)}
        </span>
      </span>
      {!locked && !done && (
        // The icon keeps its 16px stroke weight inside the 20px slot.
        <span className="flex size-5 shrink-0 items-center justify-center text-ink-faint">
          <ChevronRightIcon />
        </span>
      )}
    </>
  )

  if (locked) {
    // Same height as the bordered rows, but the border is not visible.
    return <div className={`${ROW} border-transparent bg-ink/5`}>{content}</div>
  }
  // A done row opens the same screen, which then shows what I sent.
  return (
    <Link
      to={paths.missionSubmit(mission.eventId, mission.id)}
      className={`${ROW} border-line bg-surface`}
    >
      {content}
    </Link>
  )
}
