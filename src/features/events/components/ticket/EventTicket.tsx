import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { TicketTitle } from '@/features/events/components/ticket/TicketTitle'
import { PaperGrain, Perforation, PunchHole } from '@/features/events/components/ticket/ticketParts'
import { preferJa } from '@/features/events/lib/eventText'
import { homeCategoryLabel, ticketCategory } from '@/features/events/lib/popup'
import { ticketDate, ticketNumber } from '@/features/events/lib/ticketText'
import { FREE_STAMP, TICKET_COLORS } from '@/features/events/lib/ticketStyle'
import { useMyVisitStatus } from '@/shared/api/myVisits'
import { ja } from '@/shared/i18n/ja'
import { trackClick } from '@/shared/lib/analytics'
import { useImpression } from '@/shared/lib/useImpression'
import type { EventSummary } from '@/shared/types/event'
import { SponsoredLabel } from '@/shared/ui/SponsoredLabel'

// The title animation starts when 60% of the card is on screen (Figma motion memo k1).
function useSeenOnce<T extends Element>(threshold: number) {
  const ref = useRef<T>(null)
  // Without IntersectionObserver (very old browsers) treat the card as seen right away.
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (!element || seen) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setSeen(true)
      },
      { threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [seen, threshold])

  return [ref, seen] as const
}

// Feedback (11/29): DATE and VENUE were too small to read. They are printed as label rows
// (label, then value) so the venue gets the whole width.
function Field({
  label,
  value,
  spoken,
  lang,
  muted = false,
  row = false,
  lines = 2,
  rows = 2,
}: FieldProps) {
  return (
    <div
      className={
        row
          ? 'col-start-1 col-end-3 grid grid-cols-subgrid items-baseline'
          : `col-start-3 ${rows === 3 ? 'row-span-3' : 'row-span-2'} row-start-1 flex flex-col gap-px self-end`
      }
    >
      <dt aria-hidden="true" className="font-mono text-[9px] tracking-[0.14em] text-ink-muted">
        {label}
      </dt>
      <dd
        lang={lang}
        className={`text-sm/[1.2] font-semibold break-words ${row ? (lines === 1 ? 'line-clamp-1' : 'line-clamp-2') : 'whitespace-nowrap'} ${muted ? 'text-ink-faint' : 'text-ink'}`}
      >
        {spoken ? (
          <>
            <span aria-hidden="true">{value}</span>
            <span className="sr-only">{spoken}</span>
          </>
        ) : (
          value
        )}
      </dd>
    </div>
  )
}

interface FieldProps {
  label: string
  value: string
  /** Read out instead of `value` (the printed 「¥0」 is read as 「無料」). */
  spoken?: string
  /** "ko" when `value` is the original text. */
  lang?: string
  muted?: boolean
  /** A label row on the left (DATE, VENUE, HOST). Otherwise the FARE column on the right. */
  row?: boolean
  /** Lines a label row may take before it is cut with an ellipsis. */
  lines?: 1 | 2
  /** Label rows next to the FARE column, which stays at the bottom beside the last of them. */
  rows?: 2 | 3
}

export interface EventTicketProps {
  event: EventSummary
}

// Home card printed as a train ticket (Figma: Concept 切符 / S02-k4 読める切符).
export function EventTicket({ event }: EventTicketProps) {
  const t = ja.ticket
  const kind = ticketCategory(event)
  const color = TICKET_COLORS[kind]
  // Usability test (11/29): after joining, the home list did not show it. Logged in only.
  const visit = useMyVisitStatus(event.id)
  const [ref, seen] = useSeenOnce<HTMLAnchorElement>(0.6)
  // The title motion plays only on the cards of the first screen. Cards reached by scrolling
  // (and the next pages) show the Japanese title at once, so reading the list is not slowed down.
  const [onFirstScreen, setOnFirstScreen] = useState(true)
  useLayoutEffect(() => {
    const top = ref.current?.getBoundingClientRect().top
    if (top !== undefined && top >= window.innerHeight) setOnFirstScreen(false)
  }, [ref])
  const venue = preferJa(event.venueNameJa, event.venueName)
  const impressionRef = useImpression<HTMLElement>(event, 'home')
  const organizer = preferJa(event.organizerJa ?? null, event.organizer ?? null)

  return (
    <Link
      ref={ref}
      to={`/events/${event.id}`}
      onClick={() => trackClick(event, 'home')}
      className={`relative flex min-h-[196px] overflow-hidden rounded-[10px] shadow-[0_2px_10px_rgba(26,29,38,0.08)] outline-offset-2 transition-transform duration-150 ease-out active:scale-[0.99] ${color.paper}`}
    >
      <PaperGrain />
      <article
        ref={impressionRef}
        className="relative flex min-w-0 flex-1 flex-col gap-2 py-3 pr-3 pl-4"
      >
        <div className="flex items-center gap-2">
          <p
            className={`flex shrink-0 items-center gap-1.5 rounded-[2px] py-1 pr-2.5 pl-1.5 leading-[1.4] whitespace-nowrap ${color.text}`}
          >
            <span aria-hidden="true" className={`h-4 w-1 ${color.bar}`} />
            <span className="text-xs font-bold">{homeCategoryLabel(kind)}</span>
            <span aria-hidden="true" className="font-mono text-[9px] tracking-[0.14em]">
              {t.categoryCode[kind]}
            </span>
          </p>
          {event.sponsored && <SponsoredLabel />}
          {visit && (
            <span className="shrink-0 rounded-full bg-ink px-2 py-0.5 text-[10px]/[1.4] font-bold whitespace-nowrap text-surface">
              {t.visit[visit]}
            </span>
          )}
          {/* The chip takes the room of the number: both do not fit on a narrow phone. */}
          {!visit && (
            <span
              aria-hidden="true"
              className="ml-auto truncate font-mono text-[9px]/[1.4] tracking-[0.1em] text-ink-muted"
            >
              No.{ticketNumber(event)}
            </span>
          )}
        </div>

        <TicketTitle
          eventId={event.id}
          title={event.title}
          titleJa={event.titleJa}
          visible={seen}
          animate={onFirstScreen}
        />

        {/* One line each (DATE, VENUE, HOST), close together: with two-line venues and the host
            row the ticket had grown taller than the 196px it had before the text was enlarged.
            Three rows now fit in that height. The full venue name is on the event page. */}
        <dl className="mt-auto grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-2.5 pr-1">
          <Field label={t.date} value={ticketDate(event.startDate, event.endDate)} row lines={1} />
          <Field label={t.venue} value={venue} row lines={1} />
          {/* Usability test (11/29): the organizer was hard to notice on home. One line, so
              that a long name does not change the height of the ticket. */}
          {organizer && (
            <Field
              label={t.organizer}
              value={organizer}
              spoken={t.organizerLabel(organizer)}
              lang={event.organizerJa ? undefined : 'ko'}
              row
              lines={1}
            />
          )}
          <Field
            label={t.fare}
            value={event.isFree ? t.fareFree : t.farePaid}
            spoken={event.isFree ? t.freeStamp : undefined}
            muted={event.isFree}
            rows={organizer ? 3 : 2}
          />
        </dl>
      </article>

      <Perforation />

      <div className="relative flex w-16 shrink-0 flex-col items-center gap-1.5 pt-4 pr-2 pb-3.5 pl-1">
        <span
          aria-hidden="true"
          className="font-mono text-[8px]/[1.4] tracking-[0.14em] text-ink-muted"
        >
          {t.admit}
        </span>
        <span
          aria-hidden="true"
          className={`font-mono text-sm/[1.4] font-semibold tracking-[0.06em] ${color.text}`}
        >
          {t.one}
        </span>
        {event.companionCount > 0 && (
          <span
            className={
              'mt-1 rounded-full bg-gate-soft px-1.5 text-[10px]/[1.6] font-bold text-gate-ink'
            }
          >
            <span aria-hidden="true">{t.companions(event.companionCount)}</span>
            <span className="sr-only">{t.companionsLabel(event.companionCount)}</span>
          </span>
        )}
        <span className="flex-1" />
        <PunchHole />
      </div>

      {event.isFree && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-16 bottom-6 flex size-16 -rotate-[8deg] flex-col items-center justify-center rounded-full border-2 ${FREE_STAMP}`}
        >
          <span className="absolute inset-[3px] rounded-full border border-current opacity-60" />
          <span className="font-mincho text-[17px]/[1.1] font-extrabold">{t.freeStamp}</span>
          <span className="font-mono text-[7px]/[1.4] tracking-[0.2em]">{t.freeStampCode}</span>
        </span>
      )}
    </Link>
  )
}

/** Ticket-shaped placeholder while the list loads. */
export function EventTicketSkeleton() {
  return (
    <div className="relative flex h-[196px] animate-pulse overflow-hidden rounded-[10px] bg-paper">
      <div className="flex flex-1 flex-col gap-3 py-3.5 pr-3 pl-4">
        <div className="h-6 w-24 rounded-sm bg-line/60" />
        <div className="h-8 w-4/5 rounded bg-line/60" />
        <div className="h-3 w-1/2 rounded bg-line/40" />
        <div className="mt-auto h-7 w-full rounded bg-line/40" />
      </div>
      <Perforation />
      <div className="w-16 shrink-0" />
    </div>
  )
}
