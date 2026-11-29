import { useEffect, useRef } from 'react'
import { isTrackedEvent, trackImpression, type TrackableEvent } from '@/shared/lib/analytics'
import type { AnalyticsScreen } from '@/shared/types/analytics'

// An impression counts once half of the card is on screen (C12, issue #133).
const VISIBLE_RATIO = 0.5

// One observer for every card on the page.
const onVisible = new Map<Element, () => void>()
let observer: IntersectionObserver | null = null

function watch(element: Element, callback: () => void) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < VISIBLE_RATIO) continue
        const seen = onVisible.get(entry.target)
        onVisible.delete(entry.target)
        observer?.unobserve(entry.target)
        seen?.()
      }
    },
    { threshold: VISIBLE_RATIO },
  )
  onVisible.set(element, callback)
  observer.observe(element)
  return () => {
    onVisible.delete(element)
    observer?.unobserve(element)
  }
}

/**
 * Records one impression of `event` on `screen` the first time the element behind the returned
 * ref is at least half on screen. `enabled: false` records nothing (for example a ticket that
 * is still being printed and is shown again right after).
 */
export function useImpression<T extends Element>(
  event: TrackableEvent,
  screen: AnalyticsScreen,
  enabled = true,
) {
  const ref = useRef<T>(null)
  // Survives effect re-runs (StrictMode), so the same card is not counted twice.
  const recorded = useRef<string | null>(null)
  const { id, sponsored } = event
  const active = enabled && isTrackedEvent({ id, sponsored })

  useEffect(() => {
    const element = ref.current
    const key = `${screen}:${id}`
    if (!element || !active || recorded.current === key) return
    if (typeof IntersectionObserver === 'undefined') return
    return watch(element, () => {
      recorded.current = key
      trackImpression({ id, sponsored }, screen)
    })
  }, [active, id, sponsored, screen])

  return ref
}
