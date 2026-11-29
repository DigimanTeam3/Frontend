import { Link } from 'react-router'
import { useMyParticipationsQuery } from '@/features/mypage/api'
import { SectionError } from '@/features/mypage/components/SectionError'
import { SectionLoading } from '@/features/mypage/components/SectionLoading'
import { useMyCardsQuery } from '@/shared/api/cards'
import { ja } from '@/shared/i18n/ja'
import { eventStatus } from '@/shared/lib/eventText'
import { formatDateRange } from '@/shared/lib/formatDate'
import { isCheckedIn } from '@/shared/lib/participationStatus'
import { paths } from '@/shared/lib/paths'

// The events I took part in, under the menu row that opens it. Loads when it is first opened.
// Under each event is the next step of that visit: the check-in while the event runs, the
// missions after the check-in, the card once they are done.
export function ParticipationList() {
  const { participations: copy } = ja.myPage
  const { data, isPending, isError, refetch } = useMyParticipationsQuery()
  // For "see the card": the card of a finished event. Without the list the link goes to the
  // completion screen, which finds the card itself.
  const cards = useMyCardsQuery().data?.items

  const nextStep = (
    eventId: number,
    status: 'joined' | 'verified' | 'completed',
    running: boolean,
  ) => {
    if (status === 'completed') {
      const card = cards?.find((item) => item.eventId === eventId)
      return {
        label: copy.next.card,
        to: card ? paths.cardDetail(card.id) : paths.complete(eventId),
      }
    }
    if (status === 'verified') return { label: copy.next.missions, to: paths.missions(eventId) }
    // The check-in only passes while the event runs.
    return running ? { label: copy.next.checkIn, to: paths.checkIn(eventId) } : null
  }

  return (
    <div className="border-b border-line px-1 py-3 pl-[38px]">
      {isPending && (
        <SectionLoading>
          <div className="flex flex-col gap-3">
            {[0, 1].map((item) => (
              <div key={item} className="h-10 rounded-md bg-ink/5" />
            ))}
          </div>
        </SectionLoading>
      )}
      {isError && <SectionError onRetry={() => void refetch()} />}
      {data && data.items.length === 0 && (
        <p className="text-[13px] leading-[1.6] text-ink-muted">{copy.empty}</p>
      )}
      {data && data.items.length > 0 && (
        <ul className="flex flex-col gap-1">
          {data.items.map(({ participation, event }) => {
            const step = nextStep(
              event.id,
              participation.status,
              eventStatus(event.startDate, event.endDate) === 'ongoing',
            )
            return (
              <li key={participation.id} className="flex flex-col">
                <Link
                  to={paths.eventDetail(event.id)}
                  className="flex items-center gap-3 rounded-lg py-1.5"
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span
                      lang={event.titleJa === null ? 'ko' : undefined}
                      className="text-sm leading-normal font-bold break-words text-ink"
                    >
                      {event.titleJa ?? event.title}
                    </span>
                    <span className="text-xs leading-normal text-ink-muted">
                      {formatDateRange(event.startDate, event.endDate)}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 rounded-md px-2 py-[3px] text-xs leading-normal font-bold ${
                      isCheckedIn(participation.status)
                        ? 'bg-gate text-ink'
                        : 'bg-ink/5 text-ink-muted'
                    }`}
                  >
                    {isCheckedIn(participation.status) ? copy.verified : copy.unverified}
                  </span>
                </Link>
                {step && (
                  <Link
                    to={step.to}
                    className="-mt-0.5 mb-1 self-start py-1.5 text-[13px] leading-normal font-bold text-gate-ink underline underline-offset-4"
                  >
                    {step.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
