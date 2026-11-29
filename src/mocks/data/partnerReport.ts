import { eventDetails } from '@/mocks/data/events'
import type {
  EventReport,
  MissionPhoto,
  OrgEventRow,
  OrgStats,
  ReportDay,
  ReportEvent,
  ReportMission,
} from '@/features/partner-report/types'

// Made-up partner numbers for S24 / S25 (spec: issue #129). Names are fictional.
// Every count is built from the event id and the date, so a reload shows the same numbers.

const DAY_MS = 24 * 60 * 60 * 1000
const SEOUL_OFFSET_MS = 9 * 60 * 60 * 1000

/** Today in Seoul as `YYYY-MM-DD`. */
export function seoulToday(now = Date.now()) {
  return new Date(now + SEOUL_OFFSET_MS).toISOString().slice(0, 10)
}

export function dayOf(iso: string) {
  return iso.slice(0, 10)
}

export function addDays(day: string, days: number) {
  return new Date(Date.parse(`${day}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10)
}

function daysBetween(from: string, to: string) {
  const days: string[] = []
  for (let day = from; day <= to; day = addDays(day, 1)) days.push(day)
  return days
}

// Small repeatable noise in [0, 1) from two numbers.
function noise(a: number, b: number) {
  const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453
  return x - Math.floor(x)
}

interface PartnerEventSeed {
  event: ReportEvent
  /** Verified visits on a quiet weekday at the start. */
  base: number
  missions: { missionId: number; titleJa: string; rate: number }[]
}

const extraEvents: PartnerEventSeed[] = [
  {
    event: {
      id: 201,
      title: '성수 크래프트 커피 팝업',
      titleJa: '聖水 クラフトコーヒー ポップアップ',
      venueName: '성수 창고 갤러리',
      venueNameJa: '聖水 倉庫ギャラリー',
      startDate: '2026-11-15T11:00:00+09:00',
      endDate: '2026-12-07T20:00:00+09:00',
      imageUrl: null,
    },
    base: 22,
    missions: [
      { missionId: 21, titleJa: 'おすすめの一杯を写真に撮る', rate: 0.78 },
      { missionId: 22, titleJa: 'スタッフに日本語で注文する', rate: 0.46 },
    ],
  },
  {
    event: {
      id: 202,
      title: '연남동 문구 팝업',
      titleJa: '延南洞 文具ポップアップ',
      venueName: '연남 스튜디오',
      venueNameJa: '延南スタジオ',
      startDate: '2026-11-22T12:00:00+09:00',
      endDate: '2026-12-01T20:00:00+09:00',
      imageUrl: null,
    },
    base: 14,
    missions: [
      { missionId: 31, titleJa: 'オリジナルスタンプを押す', rate: 0.84 },
      { missionId: 32, titleJa: 'お気に入りの文具を見せる', rate: 0.39 },
    ],
  },
  {
    // Not open yet: shows the empty state.
    event: {
      id: 203,
      title: '한남 겨울 라이트 가든',
      titleJa: '漢南 冬のライトガーデン',
      venueName: '한남 야외 정원',
      venueNameJa: '漢南 屋外ガーデン',
      startDate: '2026-12-05T17:00:00+09:00',
      endDate: '2026-12-25T22:00:00+09:00',
      imageUrl: null,
    },
    base: 18,
    missions: [{ missionId: 41, titleJa: 'ライトの前で写真を撮る', rate: 0.8 }],
  },
]

// The pop-up of the app's event list (id 13) is the main demo report.
const DEFAULT_MISSIONS = [
  { missionId: 1, titleJa: 'フォトスポットで写真を撮る', rate: 0.83 },
  { missionId: 2, titleJa: '限定グッズを見つける', rate: 0.52 },
  { missionId: 3, titleJa: 'スタンプを3つ集める', rate: 0.45 },
]

function seedFor(eventId: number): PartnerEventSeed | undefined {
  const extra = extraEvents.find((seed) => seed.event.id === eventId)
  if (extra) return extra
  // Any event of the app has a report too, so links from the partner dashboard always open.
  const detail = eventDetails.find((event) => event.id === eventId)
  if (!detail) return undefined
  return {
    event: {
      id: detail.id,
      title: detail.title,
      titleJa: detail.titleJa,
      venueName: detail.venueName,
      venueNameJa: detail.venueNameJa,
      startDate: detail.startDate,
      endDate: detail.endDate,
      imageUrl: detail.imageUrl,
    },
    base: eventId === 13 ? 38 : 10 + (eventId % 5) * 4,
    missions: DEFAULT_MISSIONS,
  }
}

/** Events the mock organization runs (S25). */
const ORG_EVENT_IDS = [13, 201, 202, 203]
export const mockOrganization = { id: 1, nameJa: 'サンプル観光協議会' }

// Share of today that has passed (10:00–21:00), so today's bar grows during the day.
function todayShare(now = Date.now()) {
  const hour = new Date(now + SEOUL_OFFSET_MS).getUTCHours() + new Date(now).getUTCMinutes() / 60
  return Math.min(1, Math.max(0.35, (hour - 10) / 11))
}

function dayCounts(seed: PartnerEventSeed, day: string, today: string): ReportDay {
  const start = dayOf(seed.event.startDate)
  const end = dayOf(seed.event.endDate)
  if (day < start || day > end || day > today) {
    return { date: day, impressions: 0, detailViews: 0, verifiedVisits: 0 }
  }
  const id = seed.event.id
  const index = (Date.parse(day) - Date.parse(start)) / DAY_MS
  const weekday = new Date(`${day}T00:00:00Z`).getUTCDay()
  const weekend = weekday === 0 || weekday === 6 ? 1.5 : weekday === 5 ? 1.2 : 1
  const growth = 1 + Math.min(index, 14) * 0.035
  const share = day === today ? todayShare() : 1
  const verifiedVisits = Math.round(
    seed.base * weekend * growth * (0.85 + noise(id, index) * 0.3) * share,
  )
  const detailViews = Math.round(verifiedVisits * (5.4 + noise(index, id) * 1.2))
  const impressions = Math.round(detailViews * (4.6 + noise(id + 1, index) * 1.1))
  return { date: day, impressions, detailViews, verifiedVisits }
}

/** Period the API uses when `from` / `to` are left out: event start to today (or its end). */
function defaultPeriod(seed: PartnerEventSeed, today: string) {
  const from = dayOf(seed.event.startDate)
  const end = dayOf(seed.event.endDate)
  const to = today < end ? today : end
  return { from, to: to < from ? from : to }
}

// Mission photo stand-ins: small SVG pictures (a pop-up mascot on a colored wall).
const PHOTO_COLORS: [wall: string, floor: string, body: string][] = [
  ['#fce4ec', '#f3c1d1', '#ec8faa'],
  ['#dce8f5', '#b9cfe6', '#2f64a0'],
  ['#fbe2d8', '#f2c2ae', '#d0532e'],
  ['#dfe9cf', '#c3d6aa', '#5a7a36'],
  ['#fbf0d6', '#f1dca6', '#b87c0c'],
  ['#efe8da', '#ddd2bd', '#1a1d26'],
]

function photoDataUrl(index: number) {
  const [wall, floor, body] = PHOTO_COLORS[index % PHOTO_COLORS.length]
  const x = 60 + Math.round(noise(index, 3) * 80)
  const size = 52 + Math.round(noise(index, 7) * 22)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${wall}"/><rect y="138" width="200" height="62" fill="${floor}"/><circle cx="${170 - x / 2}" cy="44" r="18" fill="#ffffff" opacity="0.7"/><rect x="${x - size / 2}" y="${142 - size * 1.3}" width="${size}" height="${size * 1.3}" rx="${size / 2}" fill="${body}"/><circle cx="${x - size / 6}" cy="${142 - size * 0.85}" r="4" fill="#ffffff"/><circle cx="${x + size / 6}" cy="${142 - size * 0.85}" r="4" fill="#ffffff"/><path d="M${x - 8} ${142 - size * 0.6} q8 7 16 0" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const PHOTO_HOURS = [11, 12, 13, 14, 15, 16, 17, 18, 19]

function missionPhotos(seed: PartnerEventSeed, days: ReportDay[], today: string): MissionPhoto[] {
  const photos: MissionPhoto[] = []
  const nowHour = new Date(Date.now() + SEOUL_OFFSET_MS).getUTCHours()
  // Newest day first; a few photos per day with visits.
  for (const [dayIndex, day] of [...days].reverse().entries()) {
    const count = Math.min(3, Math.floor(day.verifiedVisits / 15))
    for (let n = 0; n < count; n += 1) {
      const index = dayIndex * 3 + n
      const mission = seed.missions[index % seed.missions.length]
      const hour = PHOTO_HOURS[(PHOTO_HOURS.length - 1 - n * 3) % PHOTO_HOURS.length]
      // No photo from later today.
      if (day.date === today && hour >= nowHour) continue
      const minute = String(Math.floor(noise(index, seed.event.id) * 60)).padStart(2, '0')
      photos.push({
        photoId: seed.event.id * 1000 + index,
        imageUrl: photoDataUrl(index + seed.event.id),
        missionTitleJa: mission.titleJa,
        submittedAt: `${day.date}T${String(hour).padStart(2, '0')}:${minute}:00+09:00`,
      })
    }
  }
  return photos.slice(0, 24)
}

function sumDays(days: ReportDay[]) {
  return days.reduce(
    (sum, day) => ({
      impressions: sum.impressions + day.impressions,
      detailViews: sum.detailViews + day.detailViews,
      verifiedVisits: sum.verifiedVisits + day.verifiedVisits,
    }),
    { impressions: 0, detailViews: 0, verifiedVisits: 0 },
  )
}

function missionCounts(seed: PartnerEventSeed, verifiedVisits: number) {
  const missions: ReportMission[] = seed.missions.map((mission) => ({
    missionId: mission.missionId,
    titleJa: mission.titleJa,
    completions: Math.round(verifiedVisits * mission.rate),
  }))
  // Finishing every mission is at most the hardest mission.
  const lowest = Math.min(...seed.missions.map((mission) => mission.rate))
  return { missions, missionCompletions: Math.round(verifiedVisits * lowest * 0.94) }
}

/** S24 report, or undefined when the event does not exist. */
export function buildEventReport(
  eventId: number,
  range: { from: string | null; to: string | null },
  today = seoulToday(),
): EventReport | undefined {
  const seed = seedFor(eventId)
  if (!seed) return undefined
  const fallback = defaultPeriod(seed, today)
  const period = { from: range.from ?? fallback.from, to: range.to ?? fallback.to }
  const daily = daysBetween(period.from, period.to).map((day) => dayCounts(seed, day, today))
  const counts = sumDays(daily)
  const { missions, missionCompletions } = missionCounts(seed, counts.verifiedVisits)
  return {
    event: seed.event,
    period,
    totals: { ...counts, missionCompletions },
    daily,
    missions,
    missionPhotos: missionPhotos(seed, daily, today),
  }
}

/** S25 stats of the mock organization. */
export function buildOrgStats(
  range: { from: string | null; to: string | null },
  today = seoulToday(),
): OrgStats {
  const seeds = ORG_EVENT_IDS.map(seedFor).filter((seed) => seed !== undefined)
  const firstStart = seeds.map((seed) => dayOf(seed.event.startDate)).sort()[0]
  const period = { from: range.from ?? firstStart, to: range.to ?? today }
  const days = daysBetween(period.from, period.to)

  const events: OrgEventRow[] = seeds
    .map((seed) => {
      const counts = sumDays(days.map((day) => dayCounts(seed, day, today)))
      const { missionCompletions } = missionCounts(seed, counts.verifiedVisits)
      const { id, title, titleJa, startDate, endDate } = seed.event
      return {
        event: { id, title, titleJa, startDate, endDate },
        ...counts,
        missionCompletions,
        jaGuideViews: Math.round(counts.detailViews * (0.74 + noise(id, 2) * 0.08)),
        conciergeRecommendations: Math.round(counts.impressions * (0.024 + noise(id, 5) * 0.01)),
      }
    })
    .sort((a, b) => b.verifiedVisits - a.verifiedVisits || a.event.id - b.event.id)

  const sum = (pick: (row: OrgEventRow) => number) => events.reduce((n, row) => n + pick(row), 0)
  return {
    organization: mockOrganization,
    period,
    totals: {
      eventCount: events.filter((row) => row.impressions > 0).length,
      impressions: sum((row) => row.impressions),
      detailViews: sum((row) => row.detailViews),
      verifiedVisits: sum((row) => row.verifiedVisits),
      missionCompletions: sum((row) => row.missionCompletions),
      jaGuideViews: sum((row) => row.jaGuideViews),
      conciergeRecommendations: sum((row) => row.conciergeRecommendations),
    },
    events,
  }
}
