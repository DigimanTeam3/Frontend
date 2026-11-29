import { useState } from 'react'
import { Link } from 'react-router'
import { ja } from '@/shared/i18n/ja'
import { formatDate } from '@/shared/lib/formatDate'
import type { Ticket } from '@/shared/types/ticket'

export interface TicketCardProps {
  ticket: Ticket
  /** The alert page of the event that arrived for this ticket; without it no link is shown. */
  arrivedTo?: string
  onDelete: (ticketId: number) => void
}

// One saved condition as a ticket (Figma: S17 ReservationTicket). A ticket that has matched an
// event gets the solid frame, the pill and a link to that event; the others have the dashed frame.
// Deleting takes two taps: the button, then the answer to "delete this ticket?".
export function TicketCard({ ticket, arrivedTo, onDelete }: TicketCardProps) {
  const { reservationTicket: copy } = ja
  // The delete button asks first; `cameBack` tells that the question was just closed.
  const [confirming, setConfirming] = useState(false)
  const [cameBack, setCameBack] = useState(false)

  return (
    <li
      className={`flex flex-col gap-2.5 rounded-[14px] bg-surface px-4 py-3.5 ${
        ticket.matched ? 'border-2 border-gate' : 'border-[1.5px] border-dashed border-ink-faint'
      }`}
    >
      <div className="flex items-center gap-1.5">
        <p className="text-[15px] leading-[1.65] font-bold text-ink">{copy.cardLabel}</p>
        {ticket.matched && (
          <span className="ml-auto shrink-0 rounded-full bg-gate px-2 py-0.5 text-xs leading-normal font-bold text-ink">
            {copy.arrived}
          </span>
        )}
      </div>

      <p className="font-mincho text-[15px] leading-[1.5] font-extrabold break-words text-ink">
        {ticket.condition}
      </p>

      {ticket.labels.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {ticket.labels.map((label, index) => (
            <li
              // With the index: two labels may have the same text.
              key={`${index}-${label}`}
              className="rounded-md border-[1.5px] border-festival px-2.5 py-1 text-[13px] leading-normal font-bold break-words text-festival"
            >
              {label}
            </li>
          ))}
        </ul>
      )}

      {arrivedTo && (
        <Link
          to={arrivedTo}
          className="-my-1 self-start py-2 text-[13px] leading-normal font-bold text-ink underline underline-offset-4"
        >
          {copy.viewArrived}
        </Link>
      )}

      {confirming ? (
        // Asked first: a deleted ticket cannot be brought back, only made again at the counter.
        <div
          role="group"
          aria-label={copy.deleteLabel(ticket.condition)}
          className="flex flex-wrap items-center justify-end gap-2 border-t border-dashed border-ink-faint pt-2.5"
        >
          <p className="min-w-0 flex-1 basis-32 text-[13px] leading-normal font-bold text-ink">
            {copy.confirmDelete}
          </p>
          {/* Focused first: Enter on the delete button must not delete by a second Enter. */}
          <button
            type="button"
            autoFocus
            onClick={() => {
              setCameBack(true)
              setConfirming(false)
            }}
            className="shrink-0 rounded-[10px] border border-line px-3 py-2 text-[13px] leading-normal font-bold text-ink"
          >
            {copy.keep}
          </button>
          <button
            type="button"
            onClick={() => onDelete(ticket.id)}
            className="shrink-0 rounded-[10px] bg-danger px-3 py-2 text-[13px] leading-normal font-bold text-surface"
          >
            {copy.confirm}
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 border-t border-dashed border-ink-faint pt-2.5">
          <p className="min-w-0 flex-1 text-xs leading-normal text-ink-muted">
            {copy.savedOn(formatDate(ticket.createdAt))}
          </p>
          <button
            type="button"
            // Back from the question: the focus returns to the button that opened it.
            autoFocus={cameBack}
            aria-label={copy.deleteLabel(ticket.condition)}
            onClick={() => setConfirming(true)}
            className="-my-2 -mr-2 shrink-0 px-2 py-2.5 text-[13px] leading-normal font-bold text-danger"
          >
            {copy.delete}
          </button>
        </div>
      )}
    </li>
  )
}
