import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { BrandSticker } from '@/features/brand/components/BrandSticker'
import { stickerTilt } from '@/features/brand/lib/brandText'
import { EventTicket } from '@/features/events/components/ticket/EventTicket'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import type { BrandMission, BrandSticker as BrandStickerData } from '@/shared/types/brand'
import type { EventListItem } from '@/shared/types/event'
import { ChevronRightIcon } from '@/shared/ui/icons/ChevronRightIcon'
import { FlagIcon } from '@/shared/ui/icons/FlagIcon'

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-lg/[1.45] font-bold">{title}</h2>
        {hint && <p className="text-[13px]/[1.6] text-ink-muted">{hint}</p>}
      </div>
      {children}
    </section>
  )
}

function EmptyNote({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[14px] border border-dashed border-line px-4 py-3 text-[13px]/[1.6] text-ink-muted">
      {children}
    </div>
  )
}

/** Open events of the brand as the same 切符 cards as home (S02). */
export function BrandEvents({ events }: { events: EventListItem[] }) {
  const t = ja.brand.events
  return (
    <Section title={t.title}>
      {events.length === 0 ? (
        <EmptyNote>
          <p className="font-bold text-ink">{t.emptyTitle}</p>
          <p>{t.emptyBody}</p>
        </EmptyNote>
      ) : (
        <ul className="flex flex-col gap-3">
          {events.map((event) => (
            <li key={event.id}>
              <EventTicket event={event} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}

/** Brand missions. Each row opens its event (S05), where the check-in unlocks the mission. */
export function BrandMissions({
  missions,
  stickers,
}: {
  missions: BrandMission[]
  stickers: BrandStickerData[]
}) {
  const t = ja.brand.missions
  if (missions.length === 0) {
    return (
      <Section title={t.title}>
        <EmptyNote>{t.empty}</EmptyNote>
      </Section>
    )
  }

  return (
    <Section title={t.title} hint={t.hint}>
      <ul className="flex flex-col gap-2">
        {missions.map((mission) => {
          const sticker = stickers.find((item) => item.id === mission.stickerId)
          return (
            <li key={mission.id}>
              <Link
                to={paths.eventDetail(mission.eventId)}
                className="flex items-center gap-3 rounded-[14px] border border-line bg-surface p-3.5 transition-colors duration-150 ease-out active:bg-surface-2"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink">
                  <FlagIcon />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span
                    lang={mission.titleJa === null ? 'ko' : undefined}
                    className="text-[15px]/[1.5] font-bold"
                  >
                    {mission.titleJa ?? mission.title}
                  </span>
                  <span className="flex flex-wrap items-center gap-1.5 text-xs/normal">
                    <span className="rounded-md bg-surface-2 px-1.5 py-px font-bold text-ink-muted">
                      {t.method[mission.verificationMethod]}
                    </span>
                    {sticker && (
                      <span className="flex min-w-0 items-center gap-1 text-gate-ink">
                        <BrandSticker sticker={sticker} size={18} />
                        <span className="truncate">{t.reward(sticker.nameJa ?? sticker.name)}</span>
                      </span>
                    )}
                  </span>
                </span>
                <span className="flex size-5 shrink-0 items-center justify-center text-ink-faint">
                  <ChevronRightIcon />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

/** The stickers the brand gives out, laid on a sticker sheet. */
export function BrandStickers({ stickers }: { stickers: BrandStickerData[] }) {
  const t = ja.brand.stickers
  if (stickers.length === 0) {
    return (
      <Section title={t.title}>
        <EmptyNote>{t.empty}</EmptyNote>
      </Section>
    )
  }

  return (
    <Section title={t.title} hint={t.hint}>
      <ul className="grid grid-cols-3 gap-x-3 gap-y-5 rounded-[14px] border-2 border-dashed border-line bg-surface px-3 pt-5 pb-4">
        {stickers.map((sticker, index) => (
          <li key={sticker.id} className="flex flex-col items-center gap-2 text-center">
            <BrandSticker sticker={sticker} size={64} tilt={stickerTilt(index)} />
            <span
              lang={sticker.nameJa === null ? 'ko' : undefined}
              className="text-xs/[1.5] font-medium break-words [line-break:strict]"
            >
              {sticker.nameJa ?? sticker.name}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
