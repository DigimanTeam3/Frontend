import { ja } from '@/shared/i18n/ja'
import type { BadgeType } from '@/shared/types/badge'

export interface BadgeStickerProps {
  kind: BadgeType
  /** Not earned yet: the sticker loses its colour and fades. */
  locked?: boolean
  /** "11.29": printed on the last line instead of the English caption (the stamp of S10). */
  date?: string
  /**
   * The sticker fills the width of its box: give it a width here (e.g. "w-10") or put it in a
   * parent with a fixed width (it cannot size a shrink-to-fit parent by itself).
   */
  className?: string
}

// Shapes in a 160 x 160 box, like the mission stickers (src/shared/ui/MissionSticker.tsx).
const SEAL =
  'M80 20 A12.64 12.64 0 0 1 102.96 24.57 A12.64 12.64 0 0 1 122.43 37.57 A12.64 12.64 0 0 1 135.43 57.04 A12.64 12.64 0 0 1 140 80 A12.64 12.64 0 0 1 135.43 102.96 A12.64 12.64 0 0 1 122.43 122.43 A12.64 12.64 0 0 1 102.96 135.43 A12.64 12.64 0 0 1 80 140 A12.64 12.64 0 0 1 57.04 135.43 A12.64 12.64 0 0 1 37.57 122.43 A12.64 12.64 0 0 1 24.57 102.96 A12.64 12.64 0 0 1 20 80 A12.64 12.64 0 0 1 24.57 57.04 A12.64 12.64 0 0 1 37.57 37.57 A12.64 12.64 0 0 1 57.04 24.57 A12.64 12.64 0 0 1 80 20Z'
const STAR =
  'M80 40 L82.35 45.76 L88.56 46.22 L83.8 50.24 L85.29 56.28 L80 53 L74.71 56.28 L76.2 50.24 L71.44 46.22 L77.65 45.76 Z'

const INK_TEXT = 'fill-gate-ink'
const CAPTION = `${INK_TEXT} font-mono font-semibold`
const WORD = `${INK_TEXT} font-mincho font-extrabold`

// The two badges every card has, drawn as die-cut stickers of the same set as the mission
// stickers: white edge, the three sticker colours (gate, gate-ink, paper), a word in Mincho and
// a small caption. 参加 is the round gate stamp, 完走 the scalloped seal with a star. Shared by
// the card screens (S13, S14), the stamp of S10 and My Page.
export function BadgeSticker({ kind, locked = false, date, className }: BadgeStickerProps) {
  const word = ja.badgeSticker[kind]
  const caption = ja.badgeStickerCaption[kind]
  return (
    <svg
      viewBox="0 0 160 160"
      aria-hidden="true"
      className={`block aspect-square w-full drop-shadow-sm drop-shadow-ink/20 select-none ${
        locked ? 'opacity-45 grayscale' : ''
      } ${className ?? ''}`}
    >
      {kind === 'participation' ? (
        <>
          <circle cx="80" cy="80" r="62" className="fill-white stroke-white" strokeWidth={18} />
          <circle
            cx="80"
            cy="80"
            r="62"
            className="fill-gate-soft stroke-gate-ink"
            strokeWidth={2.5}
          />
          <circle cx="80" cy="80" r="54" className="fill-none stroke-gate-ink" strokeWidth={1.6} />
          <circle
            cx="80"
            cy="80"
            r="49"
            className="fill-none stroke-gate"
            strokeWidth={1.4}
            strokeDasharray="2 3"
          />
          <text
            x="80"
            y="55"
            className={CAPTION}
            fontSize={7.5}
            letterSpacing={2}
            textAnchor="middle"
          >
            {caption.top}
          </text>
          <text x="80" y="98" className={WORD} fontSize={36} textAnchor="middle">
            {word}
          </text>
          <path
            d="M54 108 H106"
            className="stroke-gate-ink"
            strokeWidth={1.4}
            strokeLinecap="round"
          />
          <text
            x="80"
            y="121"
            className={CAPTION}
            fontSize={8}
            letterSpacing={1.6}
            textAnchor="middle"
          >
            {date ?? caption.bottom}
          </text>
        </>
      ) : (
        <>
          <path
            d={SEAL}
            className="fill-white stroke-white"
            strokeWidth={18}
            strokeLinejoin="round"
          />
          <path
            d={SEAL}
            className="fill-gate stroke-gate-ink"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          <circle cx="80" cy="80" r="46" className="fill-paper stroke-gate-ink" strokeWidth={2} />
          <circle
            cx="80"
            cy="80"
            r="41"
            className="fill-none stroke-gate"
            strokeWidth={1.4}
            strokeDasharray="2 3"
          />
          <path d={STAR} className={INK_TEXT} />
          <text x="80" y="93" className={WORD} fontSize={30} textAnchor="middle">
            {word}
          </text>
          <text
            x="80"
            y="109"
            className={CAPTION}
            fontSize={6.5}
            letterSpacing={1.6}
            textAnchor="middle"
          >
            {date ?? caption.bottom}
          </text>
        </>
      )}
    </svg>
  )
}
