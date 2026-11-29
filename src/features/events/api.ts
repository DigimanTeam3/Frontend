import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { ApiError, apiClient } from '@/shared/api/client'
import { queryKeys } from '@/shared/api/queryKeys'
import { useAuthStore } from '@/shared/stores/authStore'
import type {
  EventArea,
  EventCategory,
  EventDetail,
  EventListItem,
  EventListResponse,
  FavoriteResponse,
} from '@/shared/types/event'
import type { Page } from '@/shared/types/page'

/** Query values of GET /api/events (issues #12 and #13). */
export interface EventListParams {
  keyword?: string
  category?: EventCategory
  /** YYYY-MM-DD (Seoul). Only events still open on or after this day. */
  dateFrom?: string
  /** YYYY-MM-DD (Seoul). Only events starting on or before this day. */
  dateTo?: string
  area?: EventArea
  sort?: 'date' | 'distance'
  /** Current position, needed for sort=distance. */
  lat?: number
  lng?: number
  page?: number
  size?: number
}

function toQueryString(params: object) {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') search.set(key, String(value))
  }
  const text = search.toString()
  return text ? `?${text}` : ''
}

export function getEvents(params: EventListParams = {}) {
  return apiClient<EventListResponse>(`/events${toQueryString(params)}`)
}

export function getEventDetail(eventId: number) {
  return apiClient<EventDetail>(`/events/${eventId}`)
}

/** Event list items (S04 map). */
export function useEventsQuery() {
  return useQuery({
    queryKey: queryKeys.events.list(),
    queryFn: () => getEvents(),
    select: (data) => data.items,
  })
}

/** Event list loaded page by page (S02 home, S03 search). Pass enabled=false to wait. */
export function useEventPagesQuery(
  params: Omit<EventListParams, 'page' | 'size'>,
  size: number,
  enabled = true,
) {
  return useInfiniteQuery({
    queryKey: queryKeys.events.pages({ ...params, size }),
    queryFn: ({ pageParam }) => getEvents({ ...params, page: pageParam, size }),
    enabled,
    initialPageParam: 1,
    getNextPageParam: (last) => (last.page * last.size < last.total ? last.page + 1 : undefined),
  })
}

// The server answers at most 100 per page; 20 pages guard against a wrong total.
const ALL_PAGE_SIZE = 100
const ALL_MAX_PAGES = 20

/** Every event of some conditions: the first page tells the total, the rest load together. */
export async function getAllEvents(
  params: Omit<EventListParams, 'page' | 'size'>,
  signal?: AbortSignal,
): Promise<EventListItem[]> {
  const page = (number: number) =>
    apiClient<EventListResponse>(
      `/events${toQueryString({ ...params, page: number, size: ALL_PAGE_SIZE })}`,
      { signal },
    )
  const first = await page(1)
  const pageCount = Math.min(Math.ceil(first.total / ALL_PAGE_SIZE), ALL_MAX_PAGES)
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, pageCount - 1) }, (_, i) => page(i + 2)),
  )
  // An event can move between pages while they load: keep each id once, in the server's order.
  const byId = new Map<number, EventListItem>()
  for (const item of [first, ...rest].flatMap((response) => response.items)) {
    if (!byId.has(item.id)) byId.set(item.id, item)
  }
  return [...byId.values()]
}

/** Every event of some conditions in one list (S02 exhibition and pop-up tabs). */
export function useAllEventsQuery(
  params: Omit<EventListParams, 'page' | 'size'>,
  enabled: boolean,
) {
  return useQuery({
    queryKey: queryKeys.events.allPages(params),
    queryFn: ({ signal }) => getAllEvents(params, signal),
    enabled,
  })
}

/** Number of events for some conditions (S03 filter sheet button). Asks for one item only. */
export function useEventCountQuery(
  params: Omit<EventListParams, 'page' | 'size'>,
  enabled: boolean,
) {
  return useQuery({
    queryKey: queryKeys.events.count(params),
    queryFn: () => getEvents({ ...params, page: 1, size: 1 }),
    select: (data) => data.total,
    enabled,
    placeholderData: keepPreviousData,
  })
}

export function isNotFoundError(error: unknown) {
  return error instanceof ApiError && error.status === 404
}

/** Event detail (S05). Pass null for an id that is not a number; nothing is fetched. */
export function useEventDetailQuery(eventId: number | null) {
  const signedIn = useAuthStore((state) => state.accessToken !== null)
  return useQuery({
    queryKey: queryKeys.events.detail(eventId ?? -1, signedIn),
    queryFn: () => getEventDetail(eventId as number),
    enabled: eventId !== null,
    // A missing event stays missing; only retry network and server errors.
    retry: (failureCount, error) => !isNotFoundError(error) && failureCount < 1,
  })
}

/** Puts the event into my bookmarks (on) or takes it out. Needs login; safe to repeat. */
export function setFavorite(eventId: number, on: boolean) {
  return apiClient<FavoriteResponse>(`/events/${eventId}/favorite`, {
    method: on ? 'POST' : 'DELETE',
  })
}

/**
 * The S05 bookmark button. The button and my bookmark list (S15) change at once; on a failure both
 * are put back. The list is refetched afterwards, so it ends in the server's order.
 */
export function useFavoriteMutation(eventId: number) {
  const queryClient = useQueryClient()
  const detailKey = queryKeys.events.detail(eventId, true)
  const listKey = queryKeys.me.favorites()

  return useMutation({
    mutationFn: (on: boolean) => setFavorite(eventId, on),
    onMutate: async (on) => {
      await queryClient.cancelQueries({ queryKey: detailKey })
      await queryClient.cancelQueries({ queryKey: listKey })
      const detail = queryClient.getQueryData<EventDetail>(detailKey)
      const list = queryClient.getQueryData<Page<EventListItem>>(listKey)
      if (detail) queryClient.setQueryData(detailKey, { ...detail, isFavorite: on })
      if (list) {
        const others = list.items.filter((item) => item.id !== eventId)
        const items = on && detail ? [{ ...detail, isFavorite: true }, ...others] : others
        const total = list.total + items.length - list.items.length
        queryClient.setQueryData(listKey, { ...list, items, total })
      }
      return { detail, list }
    },
    onError: (error, _on, context) => {
      // A 401 has signed the user out and cleared the cache: do not put their data back.
      if (error instanceof ApiError && error.status === 401) return
      if (context?.detail) queryClient.setQueryData(detailKey, context.detail)
      if (context?.list) queryClient.setQueryData(listKey, context.list)
    },
    onSuccess: (result) => {
      const detail = queryClient.getQueryData<EventDetail>(detailKey)
      if (detail) queryClient.setQueryData(detailKey, { ...detail, isFavorite: result.isFavorite })
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: listKey }),
  })
}
