import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { queryKeys } from '@/shared/api/queryKeys'
import { useAuthStore } from '@/shared/stores/authStore'
import type { MyParticipation } from '@/shared/types/me'
import type { Page } from '@/shared/types/page'
import type { ParticipationStatus } from '@/shared/types/participation'

// Same request and cache entry as the participation list of My Page (GET /me/participations).
const PAGE_SIZE = 100

/**
 * How far I am with an event: joined, checked in or finished; null when I have not joined it (or
 * am not logged in). One request serves every ticket on the screen.
 */
export function useMyVisitStatus(eventId: number): ParticipationStatus | null {
  const loggedIn = useAuthStore((state) => state.accessToken !== null)
  const { data } = useQuery({
    queryKey: queryKeys.me.participations(),
    queryFn: () => {
      const query = new URLSearchParams({ page: '1', size: String(PAGE_SIZE) })
      return apiClient<Page<MyParticipation>>(`/me/participations?${query}`)
    },
    enabled: loggedIn,
    select: (page) =>
      page.items.find((item) => item.event.id === eventId)?.participation.status ?? null,
  })
  return loggedIn ? (data ?? null) : null
}
