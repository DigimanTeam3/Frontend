import { useState } from 'react'
import { ja } from '@/shared/i18n/ja'
import { directionsUrl } from '@/shared/lib/directionsUrl'
import { distanceMeters } from '@/shared/lib/distance'
import { formatDistance } from '@/shared/lib/formatDistance'
import { getCurrentPosition } from '@/shared/lib/geolocation'
import { Button } from '@/shared/ui/Button'
import { buttonClassName } from '@/shared/ui/buttonStyles'
import { PinIcon } from '@/shared/ui/icons/PinIcon'

export interface CheckInIntroProps {
  /** How far from the venue the check-in passes, in meters. */
  radiusM: number
  /** Where the venue is; null when the event has no position. */
  venue: { lat: number; lng: number } | null
  /** The check is running: the button shows it and cannot be tapped again. */
  busy: boolean
  onStart: () => void
}

// Stage "intro" (Figma: S09 はじめる前): says what the check does before the browser asks for
// the location permission.
export function CheckInIntro({ radiusM, venue, busy, onStart }: CheckInIntroProps) {
  const { intro } = ja.checkIn
  const steps = [intro.stepPermission, intro.stepRadius(radiusM), intro.stepTear]
  // "Where does my phone think I am?": a look before the check itself. Nothing is sent; the
  // distance is worked out here, and the check still decides on the server.
  const [look, setLook] = useState<
    { state: 'idle' | 'busy' | 'failed' } | { state: 'done'; distanceM: number; accuracyM: number }
  >({ state: 'idle' })

  const lookAround = async () => {
    if (!venue || look.state === 'busy') return
    setLook({ state: 'busy' })
    try {
      const here = await getCurrentPosition()
      setLook({
        state: 'done',
        distanceM: distanceMeters(here, venue),
        accuracyM: Math.round(here.accuracy),
      })
    } catch {
      setLook({ state: 'failed' })
    }
  }

  return (
    <>
      <div className="flex flex-col items-center gap-5 pt-5 pb-6">
        {/* Shrinks on short screens so the button stays in view. */}
        <div
          aria-hidden="true"
          className="flex size-[min(220px,30dvh)] shrink-0 items-center justify-center rounded-full bg-gate text-ink"
        >
          <PinIcon />
        </div>
        <h1 className="text-center font-mincho text-2xl leading-[1.3] font-extrabold tracking-[0.01em] text-ink">
          {intro.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        {/* Under 375px the longer line (25 characters) no longer fits at 13px. One size smaller
            keeps it on one line at 360px; text-balance splits it evenly on anything narrower. */}
        <p className="text-center text-[13px] leading-[1.6] text-ink-muted max-[374px]:text-xs">
          {intro.body.map((line) => (
            <span key={line} className="block text-balance">
              {line}
            </span>
          ))}
        </p>
        <ol className="flex w-full flex-col gap-2.5 rounded-[14px] border border-line bg-surface p-4">
          {steps.map((step, index) => (
            <li key={step} className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gate-soft text-xs leading-normal font-bold text-gate-ink"
              >
                {index + 1}
              </span>
              <span className="min-w-0 text-[13px] leading-[1.6] text-ink">{step}</span>
            </li>
          ))}
        </ol>

        {venue && (
          <div className="flex w-full flex-col gap-2 rounded-[14px] border border-dashed border-line p-4">
            <p className="text-[13px] leading-[1.6] font-bold text-ink">{intro.lookTitle}</p>
            {look.state === 'done' && (
              <p
                role="status"
                className={`rounded-[10px] px-3 py-2 text-[13px] leading-[1.6] font-bold ${
                  look.distanceM <= radiusM ? 'bg-gate-soft text-gate-ink' : 'bg-ink/5 text-ink'
                }`}
              >
                {intro.lookResult(formatDistance(look.distanceM), look.accuracyM)}
                <span className="block font-normal text-ink-muted">
                  {look.distanceM <= radiusM ? intro.lookInside : intro.lookOutside(radiusM)}
                </span>
              </p>
            )}
            {look.state === 'failed' && (
              <p role="alert" className="text-[13px] leading-[1.6] text-danger">
                {intro.lookFailed}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={look.state === 'busy'}
                aria-busy={look.state === 'busy'}
                onClick={() => void lookAround()}
                className={buttonClassName({ variant: 'outline', size: 'sm' })}
              >
                {look.state === 'busy' ? intro.looking : intro.lookStart}
              </button>
              <a
                href={directionsUrl(venue.lat, venue.lng)}
                target="_blank"
                rel="noreferrer"
                className={buttonClassName({ variant: 'outline', size: 'sm' })}
              >
                {intro.venueMap}
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-2.5">
        <Button variant="accent" fullWidth disabled={busy} aria-busy={busy} onClick={onStart}>
          {busy ? ja.checkIn.checking : intro.start}
        </Button>
        <p className="text-center text-xs leading-normal text-ink-faint">{intro.httpsNote}</p>
      </div>
    </>
  )
}
