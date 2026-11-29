import { useEffect, useState } from 'react'

/** Seconds left of a 429 wait (Retry-After). 0 when sending is allowed. */
export function useRetryCountdown() {
  const [until, setUntil] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (until === null) return
    const timer = window.setInterval(() => {
      const current = Date.now()
      setNow(current)
      if (current >= until) setUntil(null)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [until])

  const secondsLeft = until === null ? 0 : Math.max(0, Math.ceil((until - now) / 1000))

  const start = (seconds: number) => {
    const current = Date.now()
    setNow(current)
    setUntil(current + seconds * 1000)
  }

  return { secondsLeft, start }
}
