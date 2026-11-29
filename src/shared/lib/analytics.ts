import type {
  AnalyticsBatchRequest,
  AnalyticsEvent,
  AnalyticsEventType,
  AnalyticsScreen,
} from '@/shared/types/analytics'

// Impression and click records (C12, issue #133). Records wait in a queue and go out together:
// every few seconds, when enough are waiting, and with sendBeacon when the page is left.
// Recording never blocks or breaks a screen: every failure is dropped without a retry.
// Nothing that identifies a person is sent: no login token, user id, device id or position.

const ENDPOINT = `${import.meta.env.VITE_API_BASE_URL ?? '/api'}/analytics/events`
const FLUSH_DELAY_MS = 5000
const FLUSH_COUNT = 20
/** The most records one request may carry (API proposal). */
const MAX_BATCH = 50

/** `VITE_ANALYTICS=off` turns recording off. */
export const analyticsEnabled = import.meta.env.VITE_ANALYTICS !== 'off'

/**
 * Only the sponsored (brand) events are recorded once C11 (#132) adds `sponsored` to events.
 * Until then every event is recorded. Flip this to true when the field is there.
 */
const SPONSORED_ONLY = false

/** The part of an event this file reads. */
export interface TrackableEvent {
  id: number
  sponsored?: boolean | null
}

/** Whether this event's impressions and clicks are recorded. */
export function isTrackedEvent(event: TrackableEvent) {
  return analyticsEnabled && (!SPONSORED_ONLY || event.sponsored === true)
}

let queue: AnalyticsEvent[] = []
let timer: ReturnType<typeof setTimeout> | undefined
let listening = false

const JST_OFFSET_MS = 9 * 60 * 60 * 1000

/** Now as ISO 8601 in Seoul time, e.g. "2026-11-29T10:00:03+09:00" (the API rule for times). */
function nowSeoulIso() {
  return `${new Date(Date.now() + JST_OFFSET_MS).toISOString().slice(0, 19)}+09:00`
}

function takeBatches() {
  const batches: AnalyticsEvent[][] = []
  for (let i = 0; i < queue.length; i += MAX_BATCH) batches.push(queue.slice(i, i + MAX_BATCH))
  queue = []
  if (timer !== undefined) clearTimeout(timer)
  timer = undefined
  return batches
}

function bodyOf(events: AnalyticsEvent[]) {
  const body: AnalyticsBatchRequest = { events }
  return JSON.stringify(body)
}

// Not apiClient: it adds the login token, and a 401 there would log the user out.
function post(events: AnalyticsEvent[]) {
  try {
    void fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: bodyOf(events),
      credentials: 'omit',
      // Lets the request finish if the page goes away meanwhile.
      keepalive: true,
    }).catch(() => undefined)
  } catch {
    // Dropped: recording must not break the screen.
  }
}

/** Sends what is waiting now. */
function flush() {
  for (const events of takeBatches()) post(events)
}

/** The page is going away (closed, or another app in front): hand the rest to the browser. */
function flushOnLeave() {
  for (const events of takeBatches()) {
    let sent = false
    try {
      const blob = new Blob([bodyOf(events)], { type: 'application/json' })
      sent = typeof navigator.sendBeacon === 'function' && navigator.sendBeacon(ENDPOINT, blob)
    } catch {
      sent = false
    }
    if (!sent) post(events)
  }
}

function listenForLeave() {
  if (listening || typeof document === 'undefined') return
  listening = true
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushOnLeave()
  })
  window.addEventListener('pagehide', flushOnLeave)
}

function record(type: AnalyticsEventType, eventId: number, screen: AnalyticsScreen) {
  if (!analyticsEnabled) return
  queue.push({ type, eventId, screen, at: nowSeoulIso() })
  listenForLeave()
  if (queue.length >= FLUSH_COUNT) flush()
  else timer ??= setTimeout(flush, FLUSH_DELAY_MS)
}

/** The event's card was on screen. Use `useImpression` in components. */
export function trackImpression(event: TrackableEvent, screen: AnalyticsScreen) {
  if (isTrackedEvent(event)) record('impression', event.id, screen)
}

/**
 * The user tapped through: on `home`, `map` and `concierge` to the event detail (S05),
 * on `detail` to the arrival check (S09).
 */
export function trackClick(event: TrackableEvent, screen: AnalyticsScreen) {
  if (isTrackedEvent(event)) record('click', event.id, screen)
}
