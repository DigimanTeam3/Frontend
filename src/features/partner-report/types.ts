// Response shapes of the partner report APIs (spec: issue #129).
// Every number is a count; nothing here identifies a person.

/** `YYYY-MM-DD` in Seoul time. */
export type DayString = string

export interface ReportPeriod {
  from: DayString
  to: DayString
}

export interface FunnelCounts {
  /** Times the event was shown in a list, on the map or by the AI concierge. */
  impressions: number
  /** Times the event detail (S05) was opened. */
  detailViews: number
  /** Visits that passed the GPS arrival check (S09). */
  verifiedVisits: number
}

export interface ReportTotals extends FunnelCounts {
  /** Visits that finished every mission. */
  missionCompletions: number
}

export interface ReportDay extends FunnelCounts {
  date: DayString
}

export interface ReportMission {
  missionId: number
  titleJa: string
  completions: number
}

export interface MissionPhoto {
  photoId: number
  imageUrl: string
  missionTitleJa: string
  submittedAt: string
}

export interface ReportEvent {
  id: number
  title: string
  titleJa: string | null
  venueName: string
  venueNameJa: string | null
  startDate: string
  endDate: string
  imageUrl: string | null
}

/** GET /partner/events/{eventId}/report */
export interface EventReport {
  event: ReportEvent
  period: ReportPeriod
  totals: ReportTotals
  daily: ReportDay[]
  missions: ReportMission[]
  missionPhotos: MissionPhoto[]
}

export interface OrgCounts extends ReportTotals {
  /** Times the Japanese guide (translated event info) was shown. */
  jaGuideViews: number
  /** Times the AI concierge (S16) recommended one of the events. */
  conciergeRecommendations: number
}

export interface OrgEventRow extends OrgCounts {
  event: Pick<ReportEvent, 'id' | 'title' | 'titleJa' | 'startDate' | 'endDate'>
}

/** GET /partner/org/stats */
export interface OrgStats {
  organization: { id: number; nameJa: string }
  period: ReportPeriod
  totals: OrgCounts & { eventCount: number }
  events: OrgEventRow[]
}
