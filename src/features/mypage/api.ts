import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ApiError } from '@/shared/api/errors'
import { getMyBadges } from '@/shared/api/badges'
import { queryKeys } from '@/shared/api/queryKeys'
import type { EventListItem, FavoriteResponse } from '@/shared/types/event'
import type { MyCompanion, MyParticipation, MySummary, User } from '@/shared/types/me'
import type { Page } from '@/shared/types/page'

// Page size that holds every participation (and every companion post) for now.
const PARTICIPATION_PAGE_SIZE = 100
const COMPANION_PAGE_SIZE = 100
const FAVORITE_PAGE_SIZE = 100

export function useMeQuery() {
  return useQuery({
    queryKey: queryKeys.me.profile(),
    queryFn: () => apiClient<User>('/me'),
  })
}

/**
 * Changes my display name (PATCH /me takes 1 to 50 characters as `displayName`). The answer is
 * the whole profile, so the screen shows the new name without asking again.
 */
export function useUpdateProfileMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    // Only the fields that are given change.
    mutationFn: (patch: {
      displayName?: string
      bio?: string
      pictureUrl?: string
      /** One emoji; null takes it off. */
      avatarEmoji?: string | null
    }) => apiClient<User>('/me', { method: 'PATCH', body: JSON.stringify(patch) }),
    onSuccess: (user) => queryClient.setQueryData(queryKeys.me.profile(), user),
  })
}

export function useMySummaryQuery() {
  return useQuery({
    queryKey: queryKeys.me.summary(),
    queryFn: () => apiClient<MySummary>('/me/summary'),
  })
}

// TODO(api): the badge list does not say how many badges exist in total, so the "4 / 12" of the
// Figma is shown as the earned count only.
export function useAllMyBadgesQuery() {
  return useQuery({
    queryKey: queryKeys.me.badges(),
    queryFn: () => getMyBadges(),
  })
}

export function useMyParticipationsQuery() {
  return useQuery({
    queryKey: queryKeys.me.participations(),
    queryFn: () => {
      const query = new URLSearchParams({ page: '1', size: String(PARTICIPATION_PAGE_SIZE) })
      return apiClient<Page<MyParticipation>>(`/me/participations?${query}`)
    },
  })
}

export function useMyCompanionsQuery() {
  return useQuery({
    queryKey: queryKeys.me.companions(),
    queryFn: () => {
      const query = new URLSearchParams({ page: '1', size: String(COMPANION_PAGE_SIZE) })
      return apiClient<Page<MyCompanion>>(`/me/companions?${query}`)
    },
  })
}

/** My bookmarked events, newest bookmark first (the server's order). S05 updates this cache. */
export function useMyFavoritesQuery() {
  return useQuery({
    queryKey: queryKeys.me.favorites(),
    queryFn: () => {
      const query = new URLSearchParams({ page: '1', size: String(FAVORITE_PAGE_SIZE) })
      return apiClient<Page<EventListItem>>(`/me/favorites?${query}`)
    },
  })
}

/**
 * Takes an event out of my bookmarks (`on: false`) or puts it back (`on: true`), from the list on
 * My Page. The list changes at once and is put back when the request fails; afterwards it is
 * read again, so it ends in the server's order. Both calls can be repeated safely on the server.
 */
export function useSetFavoriteMutation() {
  const queryClient = useQueryClient()
  const listKey = queryKeys.me.favorites()

  return useMutation({
    mutationFn: ({ event, on }: { event: EventListItem; on: boolean }) =>
      apiClient<FavoriteResponse>(`/events/${event.id}/favorite`, {
        method: on ? 'POST' : 'DELETE',
      }),
    onMutate: async ({ event, on }) => {
      await queryClient.cancelQueries({ queryKey: listKey })
      const list = queryClient.getQueryData<Page<EventListItem>>(listKey)
      if (list) {
        const others = list.items.filter((item) => item.id !== event.id)
        const items = on ? [event, ...others] : others
        const total = list.total + items.length - list.items.length
        queryClient.setQueryData(listKey, { ...list, items, total })
      }
      return { list }
    },
    onError: (error, _change, context) => {
      // A 401 has signed the user out and cleared the cache: do not put their data back.
      if (error instanceof ApiError && error.status === 401) return
      if (context?.list) queryClient.setQueryData(listKey, context.list)
    },
    onSettled: (_result, _error, { event }) => {
      void queryClient.invalidateQueries({ queryKey: listKey })
      // The event page (S05) shows the same bookmark on its button: it reads it again.
      void queryClient.invalidateQueries({ queryKey: queryKeys.events.detail(event.id, true) })
    },
  })
}
