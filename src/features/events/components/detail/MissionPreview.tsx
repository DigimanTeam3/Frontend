import { useMissionsQuery } from '@/shared/api/missions'
import { ja } from '@/shared/i18n/ja'

// Usability test (11/29): what the missions ask for (a photo, a few words) and that they end in
// a memory card were only found out at the venue. Shown here, before going. Left out while the
// list loads, when it cannot be read, and for an event without missions.
export function MissionPreview({ eventId }: { eventId: number }) {
  const t = ja.eventDetail.missionPreview
  const missions = useMissionsQuery(eventId).data?.items
  if (!missions || missions.length === 0) return null
  const photos = missions.filter((mission) => mission.verificationMethod === 'photo').length
  const texts = missions.length - photos

  return (
    <section className="flex flex-col gap-2 rounded-[14px] border border-dashed border-gate bg-gate-soft/60 p-4">
      <h2 className="text-[15px]/[1.5] font-bold text-ink">{t.title(missions.length)}</h2>
      <ul className="flex flex-wrap gap-1.5">
        {photos > 0 && (
          <li className="rounded-full bg-surface px-2.5 py-1 text-xs/[1.5] font-bold text-gate-ink">
            {t.photo(photos)}
          </li>
        )}
        {texts > 0 && (
          <li className="rounded-full bg-surface px-2.5 py-1 text-xs/[1.5] font-bold text-gate-ink">
            {t.text(texts)}
          </li>
        )}
      </ul>
      <p className="text-[13px]/[1.6] text-ink-muted">{t.body}</p>
    </section>
  )
}
