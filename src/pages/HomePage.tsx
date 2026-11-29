import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useAllEventsQuery, useEventDetailQuery, useEventPagesQuery } from '@/features/events/api'
import chevronIcon from '@/features/events/assets/chevron.svg'
import mapEntryIcon from '@/features/events/assets/map-entry.svg'
import searchIcon from '@/features/events/assets/search.svg'
import { EventTicket, EventTicketSkeleton } from '@/features/events/components/ticket/EventTicket'
import {
  homeCategoryLabel,
  isPopup,
  ticketCategory,
  type HomeCategory,
} from '@/features/events/lib/popup'
import { seoulDateString, seoulHeaderDate } from '@/features/events/lib/seoulDate'
import { useNextPageTrigger } from '@/features/events/lib/useNextPageTrigger'
import { ja } from '@/shared/i18n/ja'
import { State } from '@/shared/ui/State'
import type { EventSummary } from '@/shared/types/event'

const PAGE_SIZE = 10
const CATEGORIES: HomeCategory[] = ['festival', 'exhibition', 'performance', 'popup']
/** The KOREC demo event (QA #101): first in every tab that shows its category, while it runs. */
const PINNED_EVENT_ID = 1

function parseCategory(value: string | null): HomeCategory | undefined {
  return CATEGORIES.find((category) => category === value)
}

/** The pinned event, if this tab shows it: not over yet, and of the chosen category (or all). */
function pinnedFor(
  event: EventSummary | undefined,
  category: HomeCategory | undefined,
  today: string,
) {
  if (!event || event.endDate.slice(0, 10) < today) return undefined
  if (category !== undefined && ticketCategory(event) !== category) return undefined
  return event
}

// S02 home: tickets you can still go to, soonest first (Figma: Concept 切符 / S02-k4).
export function HomePage() {
  const t = ja.home
  const [searchParams, setSearchParams] = useSearchParams()
  const category = parseCategory(searchParams.get('category'))
  // Fixed when the screen opens: passing midnight should not reload the list and lose the scroll.
  const [today] = useState(() => seoulDateString())
  // Pop-up stores come as exhibitions, so these two tabs load every exhibition and split them.
  const split = category === 'exhibition' || category === 'popup'
  const paged = useEventPagesQuery(
    { category: split ? undefined : category, dateFrom: today },
    PAGE_SIZE,
    !split,
  )
  const exhibitions = useAllEventsQuery({ category: 'exhibition', dateFrom: today }, split)
  // Fetched on its own so it is on top from the first render, wherever the list pages it.
  // If it cannot be loaded, the list is shown as is.
  const pinnedQuery = useEventDetailQuery(PINNED_EVENT_ID)
  const pinned = {
    event: pinnedFor(pinnedQuery.data, category, today),
    pending: pinnedQuery.isPending,
  }

  const selectCategory = (next: HomeCategory | undefined) =>
    setSearchParams(next ? { category: next } : {}, { replace: true })

  return (
    <section className="flex flex-col">
      <header className="flex flex-col gap-0.5 pt-2 pb-3">
        <p className="font-mono text-[10px]/[1.4] font-medium tracking-[0.14em] whitespace-pre text-ink-muted">
          {`${t.place}  ·  ${seoulHeaderDate()}`}
        </p>
        <h1 className="text-[22px]/[1.4] font-bold">{t.greeting}</h1>
      </header>

      {/* Entrances to S03 search and S16 AI desk. Not in Figma yet (proposal). */}
      <div className="flex gap-2 pb-4">
        <Link
          to="/search"
          className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm text-ink-muted transition-colors duration-150 ease-out active:bg-surface-2"
        >
          <img src={searchIcon} alt="" width={18} height={18} />
          <span className="truncate">{t.search}</span>
        </Link>
        <Link
          to="/concierge"
          className="flex h-11 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-bold text-white transition-opacity duration-150 ease-out active:opacity-80"
        >
          {t.askAi}
        </Link>
      </div>

      {/* Entrance to S04 map (Figma: ui / MapEntry). */}
      <Link
        to="/map"
        className="mb-4 flex h-[72px] items-center gap-3 rounded-2xl border border-line bg-surface pr-4 pl-3 transition-colors duration-150 ease-out active:bg-surface-2"
      >
        <span className="h-12 w-14 shrink-0 overflow-hidden rounded-[10px] bg-exhibit-soft">
          <img src={mapEntryIcon} alt="" width={56} height={48} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[15px]/[1.65] font-bold">{t.mapEntry.title}</span>
          <span className="truncate text-xs/[1.5] text-ink-muted">{t.mapEntry.body}</span>
        </span>
        <img src={chevronIcon} alt="" width={20} height={20} className="shrink-0" />
      </Link>

      <h2 className="pb-4 text-lg/[1.45] font-bold">{t.title}</h2>

      {/* Five tabs are wider than a phone: the row scrolls sideways (padding keeps the tap area). */}
      <nav aria-label={t.categories} className="-mx-gutter pb-3">
        <ul className="flex [scrollbar-width:none] gap-2 overflow-x-auto px-gutter py-1">
          {[undefined, ...CATEGORIES].map((value) => {
            const active = value === category
            return (
              <li key={value ?? 'all'} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(value)}
                  className={`relative flex h-9 items-center rounded-full border px-3.5 text-[13px]/[1.6] whitespace-nowrap transition-colors duration-150 ease-out before:absolute before:-inset-1 before:content-[''] ${
                    active
                      ? 'border-ink bg-ink font-bold text-white'
                      : 'border-line bg-surface text-ink active:bg-surface-2'
                  }`}
                >
                  {value ? homeCategoryLabel(value) : t.all}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {split ? (
        <SplitList
          // A new tab starts at its first tickets.
          key={category}
          query={exhibitions}
          popup={category === 'popup'}
          pinned={pinned}
          onShowAll={() => selectCategory(undefined)}
        />
      ) : (
        <PagedList
          query={paged}
          category={category}
          pinned={pinned}
          onShowAll={() => selectCategory(undefined)}
        />
      )}
    </section>
  )
}

interface Pinned {
  event: EventSummary | undefined
  pending: boolean
}

interface PagedListProps {
  query: ReturnType<typeof useEventPagesQuery>
  category: HomeCategory | undefined
  pinned: Pinned
  onShowAll: () => void
}

// All, festival and performance: the server pages the list.
function PagedList({ query, category, pinned, onShowAll }: PagedListProps) {
  const { fetchNextPage, hasNextPage, isFetching, isFetchingNextPage, isFetchNextPageError } = query
  return (
    <HomeList
      events={query.data?.pages.flatMap((page) => page.items) ?? []}
      pinned={pinned}
      pending={query.isPending}
      failed={query.isError}
      onRetry={() => void query.refetch()}
      filtered={category !== undefined}
      onShowAll={onShowAll}
      // Wait while any fetch runs: starting the next page would cancel a background refetch.
      canLoadMore={hasNextPage && !isFetching && !isFetchNextPageError}
      loadingMore={isFetchingNextPage}
      loadMoreFailed={isFetchNextPageError}
      onLoadMore={() => void fetchNextPage()}
    />
  )
}

interface SplitListProps {
  query: ReturnType<typeof useAllEventsQuery>
  popup: boolean
  pinned: Pinned
  onShowAll: () => void
}

// Exhibition and pop-up: every exhibition is loaded at once, then shown ten more at a time.
function SplitList({ query, popup, pinned, onShowAll }: SplitListProps) {
  const [shown, setShown] = useState(PAGE_SIZE)
  const events = (query.data ?? []).filter((event) => isPopup(event) === popup)
  return (
    <HomeList
      events={events.slice(0, shown)}
      pinned={pinned}
      pending={query.isPending}
      failed={query.isError}
      onRetry={() => void query.refetch()}
      filtered
      onShowAll={onShowAll}
      canLoadMore={shown < events.length}
      loadingMore={false}
      loadMoreFailed={false}
      onLoadMore={() => setShown((count) => count + PAGE_SIZE)}
    />
  )
}

interface HomeListProps {
  events: EventSummary[]
  /** Shown first, and not again where the list has it. */
  pinned: Pinned
  pending: boolean
  /** The list could not be loaded (the first time, or a refetch with nothing shown). */
  failed: boolean
  onRetry: () => void
  /** A category is chosen: the empty state offers all events. */
  filtered: boolean
  onShowAll: () => void
  canLoadMore: boolean
  loadingMore: boolean
  loadMoreFailed: boolean
  onLoadMore: () => void
}

function HomeList({
  events: listed,
  pinned,
  pending,
  failed,
  onRetry,
  filtered,
  onShowAll,
  canLoadMore,
  loadingMore,
  loadMoreFailed,
  onLoadMore,
}: HomeListProps) {
  const t = ja.home
  const pin = pinned.event
  const events = pin ? [pin, ...listed.filter((event) => event.id !== pin.id)] : listed
  const sentinelRef = useNextPageTrigger(onLoadMore, canLoadMore, events.length)

  // Waits for the pinned event too, so it does not push the list down after it appears.
  if (pending || pinned.pending) {
    return (
      <div aria-busy="true" className="flex flex-col gap-4">
        <p className="sr-only">{ja.common.loading}</p>
        <EventTicketSkeleton />
        <EventTicketSkeleton />
        <EventTicketSkeleton />
      </div>
    )
  }

  if (failed && listed.length === 0) {
    return <State kind="error" className="py-16" onRetry={onRetry} />
  }

  if (events.length === 0) {
    return (
      <State
        kind="empty"
        className="py-16"
        title={filtered ? t.emptyCategory : t.empty}
        action={filtered ? { label: t.showAll, onClick: onShowAll } : undefined}
      />
    )
  }

  return (
    <>
      <ul className="flex flex-col gap-4">
        {events.map((event) => (
          <li key={event.id}>
            <EventTicket event={event} />
          </li>
        ))}
      </ul>
      <div ref={sentinelRef} className="flex min-h-12 items-center justify-center py-4">
        {loadingMore && <p className="text-xs text-ink-muted">{ja.common.loading}</p>}
        {loadMoreFailed && (
          <p role="alert" className="flex items-center gap-3 text-xs text-danger">
            {t.loadMoreError}
            <button
              type="button"
              onClick={onLoadMore}
              className="font-bold text-ink underline underline-offset-4"
            >
              {t.retry}
            </button>
          </p>
        )}
      </div>
    </>
  )
}
