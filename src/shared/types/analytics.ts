// Impression and click records (C12). Matches the API proposal in issue #133.
// Nothing here identifies a person: no user id, token, name, device id or position.

/** `impression`: the card was on screen. `click`: the user tapped through to the next step. */
export type AnalyticsEventType = 'impression' | 'click'

/**
 * Where the record was made. A click on `home`, `map` or `concierge` opens the event detail (S05);
 * a click on `detail` opens the arrival check (S09).
 */
export type AnalyticsScreen = 'home' | 'map' | 'concierge' | 'detail'

/** One record in POST /api/analytics/events. */
export interface AnalyticsEvent {
  type: AnalyticsEventType
  eventId: number
  screen: AnalyticsScreen
  /** ISO 8601 with +09:00 */
  at: string
}

/** POST /api/analytics/events request body (1 to 50 records). Answered with 202 and no body. */
export interface AnalyticsBatchRequest {
  events: AnalyticsEvent[]
}
