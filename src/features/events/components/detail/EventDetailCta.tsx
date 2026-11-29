import { Link } from 'react-router'
import { eventStatus } from '@/features/events/lib/eventText'
import { ja } from '@/shared/i18n/ja'
import { trackClick, type TrackableEvent } from '@/shared/lib/analytics'

const BUTTON = 'flex h-[52px] items-center justify-center rounded-[14px] px-5 text-[15px] font-bold'

export interface EventDetailCtaProps {
  event: TrackableEvent & { startDate: string; endDate: string }
}

// Fixed bottom bar: entrances to S07 (write a companion post) and S09 (gate).
// It sits over the tab bar on this screen, as in the Figma S05 frame.
// The gate opens only while the event is on; before and after, the button says why it is closed.
export function EventDetailCta({ event }: EventDetailCtaProps) {
  const eventId = event.id
  const t = ja.eventDetail
  const status = eventStatus(event.startDate, event.endDate)
  const open = status === 'ongoing'

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 mx-auto flex max-w-[430px] flex-col gap-2.5 border-t border-line bg-surface px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)]">
      <p className="flex items-center gap-1.5 text-xs/normal text-ink-muted">
        <span aria-hidden className={`size-2 rounded-full ${open ? 'bg-gate' : 'bg-ink-faint'}`} />
        {t.checkInHint[status]}
      </p>
      <div className="flex gap-2.5">
        <Link
          to={`/events/${eventId}/companions/new`}
          className={`${BUTTON} border border-line bg-surface text-ink`}
        >
          {t.writeRecruit}
        </Link>
        {open ? (
          <Link
            to={`/events/${eventId}/check-in`}
            onClick={() => trackClick(event, 'detail')}
            className={`${BUTTON} flex-1 bg-gate-ink text-white shadow-[0_6px_16px_-6px_var(--color-gate-ink)] active:opacity-85`}
          >
            {t.checkIn}
          </Link>
        ) : (
          <button type="button" disabled className={`${BUTTON} flex-1 bg-surface-2 text-ink-faint`}>
            {t.checkInClosed[status]}
          </button>
        )}
      </div>
    </div>
  )
}
