import type { ReactNode } from 'react'
import { ja } from '@/shared/i18n/ja'
import type { MissionStickerKind } from '@/shared/lib/missionSticker'

export interface MissionStickerProps {
  kind: MissionStickerKind
  /** Not earned yet: the sticker loses its colour and fades. */
  locked?: boolean
  /**
   * The sticker fills the width of its box: give it a width here (e.g. "w-12") or put it in a
   * parent with a fixed width.
   */
  className?: string
}

// The drawings, in a 160 x 160 box. Each one is a die-cut sticker: a white edge (the same shape
// with a thick white line), then the shape in the three sticker colours (gate, gate-ink, paper).
// `label` is the word on the sticker, `caption` the small line under it (both from ja.ts).
const ART: Record<MissionStickerKind, (label: string, caption: string) => ReactNode> = {
  // An instant photo held with a piece of tape.
  photoToday: (label, caption) => (
    <>
      <g transform="rotate(-6 80 80)">
        <rect
          className="fill-white stroke-white"
          x="34"
          y="24"
          width="92"
          height="114"
          rx="5"
          strokeWidth={18}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <rect
          className="fill-white stroke-white"
          x="62"
          y="15"
          width="36"
          height="14"
          strokeWidth={18}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <rect
          className="fill-paper stroke-gate-ink"
          x="34"
          y="24"
          width="92"
          height="114"
          rx="5"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <rect className="fill-gate-soft" x="42" y="32" width="76" height="64" rx="2" />
        <circle className="fill-gate stroke-gate-ink" cx="102" cy="48" r="7" strokeWidth={1.8} />
        <path className="fill-gate" d="M43 95 L43 80 Q58 62 74 76 L92 95 Z" />
        <path className="fill-gate-ink" d="M60 95 Q84 58 117 84 L117 95 Z" />
        <rect
          className="fill-none stroke-gate-ink"
          x="42"
          y="32"
          width="76"
          height="64"
          rx="2"
          strokeWidth={2}
        />
        <text
          className="fill-gate-ink font-mincho font-extrabold"
          x="80"
          y="118"
          fontSize={14.5}
          textAnchor="middle"
        >
          {label}
        </text>
        <text
          className="fill-gate-ink font-mono font-semibold"
          x="80"
          y="130"
          fontSize={6}
          letterSpacing={1.2}
          textAnchor="middle"
        >
          {caption}
        </text>
        <rect
          className="fill-gate"
          x="62"
          y="15"
          width="36"
          height="14"
          opacity={0.92}
          transform="rotate(4 80 22)"
        />
      </g>
    </>
  ),
  // A ring memo pad with a pencil.
  oneLine: (label, caption) => (
    <>
      <rect
        className="fill-white stroke-white"
        x="34"
        y="28"
        width="92"
        height="108"
        rx="8"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect
        className="fill-white stroke-white"
        x="46"
        y="20"
        width="68"
        height="12"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect
        className="fill-paper stroke-gate-ink"
        x="34"
        y="28"
        width="92"
        height="108"
        rx="8"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        className="fill-gate stroke-gate-ink"
        d="M34 48 L34 36 Q34 28 42 28 L118 28 Q126 28 126 36 L126 48 Z"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <circle className="fill-paper stroke-gate-ink" cx="50" cy="39" r="3.4" strokeWidth={1.8} />
      <path className="stroke-gate-ink" d="M50 38 L50 22" strokeWidth={3} strokeLinecap="round" />
      <circle className="fill-paper stroke-gate-ink" cx="65" cy="39" r="3.4" strokeWidth={1.8} />
      <path className="stroke-gate-ink" d="M65 38 L65 22" strokeWidth={3} strokeLinecap="round" />
      <circle className="fill-paper stroke-gate-ink" cx="80" cy="39" r="3.4" strokeWidth={1.8} />
      <path className="stroke-gate-ink" d="M80 38 L80 22" strokeWidth={3} strokeLinecap="round" />
      <circle className="fill-paper stroke-gate-ink" cx="95" cy="39" r="3.4" strokeWidth={1.8} />
      <path className="stroke-gate-ink" d="M95 38 L95 22" strokeWidth={3} strokeLinecap="round" />
      <circle className="fill-paper stroke-gate-ink" cx="110" cy="39" r="3.4" strokeWidth={1.8} />
      <path className="stroke-gate-ink" d="M110 38 L110 22" strokeWidth={3} strokeLinecap="round" />
      <text
        className="fill-gate-ink font-mincho font-extrabold"
        x="80"
        y="74"
        fontSize={13.5}
        textAnchor="middle"
      >
        {label}
      </text>
      <path
        className="fill-none stroke-gate"
        d="M48 90 q5 -6 10 0 t10 0 t10 0 t10 0 t10 0"
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <path
        className="fill-none stroke-gate"
        d="M48 104 q5 -6 10 0 t10 0 t10 0"
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <text
        className="fill-gate-ink font-mono font-semibold"
        x="48"
        y="125"
        fontSize={6}
        letterSpacing={1.2}
        textAnchor="start"
      >
        {caption}
      </text>
      <g transform="translate(106 108) rotate(35)">
        <rect
          className="fill-gate stroke-gate-ink"
          x="-4.5"
          y="-18"
          width="9"
          height="24"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <rect className="fill-gate-ink" x="-4.5" y="-18" width="9" height="5" />
        <path
          className="fill-paper stroke-gate-ink"
          d="M-4.5 6 L0 15 L4.5 6 Z"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path className="fill-gate-ink" d="M-1.7 11.6 L0 15 L1.7 11.6 Z" />
      </g>
    </>
  ),
  // A picture frame with a name plate.
  favoriteWork: (label, caption) => (
    <>
      <rect
        className="fill-white stroke-white"
        x="36"
        y="22"
        width="88"
        height="98"
        rx="4"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect
        className="fill-white stroke-white"
        x="50"
        y="112"
        width="60"
        height="20"
        rx="4"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect
        className="fill-gate stroke-gate-ink"
        x="36"
        y="22"
        width="88"
        height="98"
        rx="4"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <rect
        className="fill-paper stroke-gate-ink"
        x="47"
        y="33"
        width="66"
        height="76"
        rx="2"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <circle className="fill-paper" cx="41.5" cy="27.5" r="2.2" />
      <circle className="fill-paper" cx="118.5" cy="27.5" r="2.2" />
      <circle className="fill-paper" cx="41.5" cy="114.5" r="2.2" />
      <circle className="fill-paper" cx="118.5" cy="114.5" r="2.2" />
      <path
        className="fill-gate stroke-gate-ink"
        d="M80 77.4 C57.6 64.6 65.6 48.6 80 58.2 C94.4 48.6 102.4 64.6 80 77.4Z"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <path
        className="fill-gate-ink"
        d="M102 41 Q102.9 45.1 107 46 Q102.9 46.9 102 51 Q101.1 46.9 97 46 Q101.1 45.1 102 41Z"
      />
      <path
        className="fill-gate-ink"
        d="M58 76.5 Q58.63 79.37 61.5 80 Q58.63 80.63 58 83.5 Q57.37 80.63 54.5 80 Q57.37 79.37 58 76.5Z"
      />
      <text
        className="fill-gate-ink font-mincho font-extrabold"
        x="80"
        y="101"
        fontSize={11.5}
        textAnchor="middle"
      >
        {label}
      </text>
      <rect
        className="fill-paper stroke-gate-ink"
        x="50"
        y="112"
        width="60"
        height="20"
        rx="4"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <text
        className="fill-gate-ink font-mono font-semibold"
        x="80"
        y="125.5"
        fontSize={6.5}
        letterSpacing={1.2}
        textAnchor="middle"
      >
        {caption}
      </text>
    </>
  ),
  // An award rosette.
  highlight: (label, caption) => (
    <>
      <path
        className="fill-white stroke-white"
        d="M64 96 L50 146 L66 136 L76 148 L84 100 Z"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        className="fill-white stroke-white"
        d="M96 96 L110 146 L94 136 L84 148 L76 100 Z"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        className="fill-white stroke-white"
        d="M80 22 A10.09 10.09 0 0 1 98.22 26.16 A10.09 10.09 0 0 1 112.84 37.81 A10.09 10.09 0 0 1 120.95 54.65 A10.09 10.09 0 0 1 120.95 73.35 A10.09 10.09 0 0 1 112.84 90.19 A10.09 10.09 0 0 1 98.22 101.84 A10.09 10.09 0 0 1 80 106 A10.09 10.09 0 0 1 61.78 101.84 A10.09 10.09 0 0 1 47.16 90.19 A10.09 10.09 0 0 1 39.05 73.35 A10.09 10.09 0 0 1 39.05 54.65 A10.09 10.09 0 0 1 47.16 37.81 A10.09 10.09 0 0 1 61.78 26.16 A10.09 10.09 0 0 1 80 22Z"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        className="fill-gate stroke-gate-ink"
        d="M96 96 L110 146 L94 136 L84 148 L76 100 Z"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        className="fill-gate stroke-gate-ink"
        d="M64 96 L50 146 L66 136 L76 148 L84 100 Z"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        className="fill-gate stroke-gate-ink"
        d="M80 22 A10.09 10.09 0 0 1 98.22 26.16 A10.09 10.09 0 0 1 112.84 37.81 A10.09 10.09 0 0 1 120.95 54.65 A10.09 10.09 0 0 1 120.95 73.35 A10.09 10.09 0 0 1 112.84 90.19 A10.09 10.09 0 0 1 98.22 101.84 A10.09 10.09 0 0 1 80 106 A10.09 10.09 0 0 1 61.78 101.84 A10.09 10.09 0 0 1 47.16 90.19 A10.09 10.09 0 0 1 39.05 73.35 A10.09 10.09 0 0 1 39.05 54.65 A10.09 10.09 0 0 1 47.16 37.81 A10.09 10.09 0 0 1 61.78 26.16 A10.09 10.09 0 0 1 80 22Z"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <circle
        className="fill-paper stroke-gate-ink"
        cx="80"
        cy="64"
        r="32"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <circle
        className="fill-none stroke-gate"
        cx="80"
        cy="64"
        r="28"
        strokeWidth={1.4}
        strokeDasharray="2 3"
      />
      <path
        className="fill-gate-ink"
        d="M80 39 L82.35 44.76 L88.56 45.22 L83.8 49.24 L85.29 55.28 L80 52 L74.71 55.28 L76.2 49.24 L71.44 45.22 L77.65 44.76 Z"
      />
      <text
        className="fill-gate-ink font-mincho font-extrabold"
        x="80"
        y="72"
        fontSize={11}
        textAnchor="middle"
      >
        {label}
      </text>
      <text
        className="fill-gate-ink font-mono font-semibold"
        x="80"
        y="84"
        fontSize={6}
        letterSpacing={1.2}
        textAnchor="middle"
      >
        {caption}
      </text>
    </>
  ),
  // A map pin with a camera.
  photoSpot: (label, caption) => (
    <>
      <path
        className="fill-white stroke-white"
        d="M80 148 C62 122 36 102 36 66 A44 44 0 1 1 124 66 C124 102 98 122 80 148 Z"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        className="fill-gate stroke-gate-ink"
        d="M80 148 C62 122 36 102 36 66 A44 44 0 1 1 124 66 C124 102 98 122 80 148 Z"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <circle
        className="fill-paper stroke-gate-ink"
        cx="80"
        cy="66"
        r="36"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <rect className="fill-gate-ink" x="71" y="37.5" width="12" height="7" rx="2" />
      <rect
        className="fill-gate-soft stroke-gate-ink"
        x="63"
        y="42"
        width="34"
        height="24"
        rx="5"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <circle
        className="fill-gate stroke-gate-ink"
        cx="80"
        cy="54"
        r="7"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <circle className="fill-paper" cx="80" cy="54" r="2.2" />
      <circle className="fill-gate-ink" cx="91" cy="47.5" r="1.6" />
      <text
        className="fill-gate-ink font-mincho font-extrabold"
        x="80"
        y="82"
        fontSize={8.4}
        textAnchor="middle"
      >
        {label}
      </text>
      <text
        className="fill-gate-ink font-mono font-semibold"
        x="80"
        y="92.5"
        fontSize={5.6}
        letterSpacing={1.2}
        textAnchor="middle"
      >
        {caption}
      </text>
    </>
  ),
  // A hang tag with a crown.
  recommend: (label, caption) => (
    <>
      <path
        className="fill-white stroke-white"
        d="M80 16 L120 46 L120 134 Q120 142 112 142 L48 142 Q40 142 40 134 L40 46 Z"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        className="fill-paper stroke-gate-ink"
        d="M80 16 L120 46 L120 134 Q120 142 112 142 L48 142 Q40 142 40 134 L40 46 Z"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        className="fill-none stroke-gate"
        d="M80 26 L113 51 L113 131 Q113 135 109 135 L51 135 Q47 135 47 131 L47 51 Z"
        strokeWidth={1.4}
        strokeDasharray="2 3"
        strokeLinejoin="round"
      />
      <circle className="fill-white stroke-gate-ink" cx="80" cy="41" r="5.5" strokeWidth={2} />
      <path
        className="fill-gate stroke-gate-ink"
        d="M58 92 L54 66 L68 78 L80 58 L92 78 L106 66 L102 92 Z"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <rect className="fill-gate-ink" x="57" y="92" width="46" height="6" rx="2" />
      <circle className="fill-gate-ink" cx="54" cy="66" r="2.8" />
      <circle className="fill-gate-ink" cx="80" cy="58" r="2.8" />
      <circle className="fill-gate-ink" cx="106" cy="66" r="2.8" />
      <text
        className="fill-gate-ink font-mincho font-extrabold"
        x="80"
        y="120"
        fontSize={15}
        textAnchor="middle"
      >
        {label}
      </text>
      <text
        className="fill-gate-ink font-mono font-semibold"
        x="80"
        y="131"
        fontSize={5.8}
        letterSpacing={1.2}
        textAnchor="middle"
      >
        {caption}
      </text>
    </>
  ),
  // A compass over a name band.
  newFind: (label, caption) => (
    <>
      <circle
        className="fill-white stroke-white"
        cx="80"
        cy="70"
        r="48"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect
        className="fill-white stroke-white"
        x="24"
        y="104"
        width="112"
        height="32"
        rx="5"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle
        className="fill-paper stroke-gate-ink"
        cx="80"
        cy="70"
        r="48"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <circle
        className="fill-gate-soft stroke-gate-ink"
        cx="80"
        cy="70"
        r="38"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <path className="stroke-gate-ink" d="M80 30 L80 24" strokeWidth={2.2} strokeLinecap="round" />
      <path
        className="stroke-gate-ink"
        d="M100.75 34.06 L102.5 31.03"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        className="stroke-gate-ink"
        d="M115.94 49.25 L118.97 47.5"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        className="stroke-gate-ink"
        d="M120 70 L126 70"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path
        className="stroke-gate-ink"
        d="M115.94 90.75 L118.97 92.5"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        className="stroke-gate-ink"
        d="M100.75 105.94 L102.5 108.97"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        className="stroke-gate-ink"
        d="M80 110 L80 116"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path
        className="stroke-gate-ink"
        d="M59.25 105.94 L57.5 108.97"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        className="stroke-gate-ink"
        d="M44.06 90.75 L41.03 92.5"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path className="stroke-gate-ink" d="M40 70 L34 70" strokeWidth={2.2} strokeLinecap="round" />
      <path
        className="stroke-gate-ink"
        d="M44.06 49.25 L41.03 47.5"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        className="stroke-gate-ink"
        d="M59.25 34.06 L57.5 31.03"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <g transform="rotate(32 80 70)">
        <path
          className="fill-gate-ink stroke-gate-ink"
          d="M80 40 L88 70 L72 70 Z"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          className="fill-gate stroke-gate-ink"
          d="M80 100 L88 70 L72 70 Z"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <circle
          className="fill-paper stroke-gate-ink"
          cx="80"
          cy="70"
          r="3.6"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </g>
      <path
        className="fill-gate-ink"
        d="M60 47.5 Q60.81 51.19 64.5 52 Q60.81 52.81 60 56.5 Q59.19 52.81 55.5 52 Q59.19 51.19 60 47.5Z"
      />
      <rect
        className="fill-paper stroke-gate-ink"
        x="24"
        y="104"
        width="112"
        height="32"
        rx="5"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <text
        className="fill-gate-ink font-mincho font-extrabold"
        x="80"
        y="122.5"
        fontSize={13.5}
        textAnchor="middle"
      >
        {label}
      </text>
      <text
        className="fill-gate-ink font-mono font-semibold"
        x="80"
        y="131.5"
        fontSize={5.4}
        letterSpacing={1.2}
        textAnchor="middle"
      >
        {caption}
      </text>
    </>
  ),
  // Two faces side by side.
  together: (label, caption) => (
    <>
      <circle
        className="fill-white stroke-white"
        cx="60"
        cy="62"
        r="34"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle
        className="fill-white stroke-white"
        cx="100"
        cy="62"
        r="34"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect
        className="fill-white stroke-white"
        x="26"
        y="100"
        width="108"
        height="34"
        rx="17"
        strokeWidth={18}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle
        className="fill-gate stroke-gate-ink"
        cx="60"
        cy="62"
        r="34"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <circle
        className="fill-paper stroke-gate-ink"
        cx="100"
        cy="62"
        r="34"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <circle className="fill-gate-ink" cx="42" cy="58" r="2.5" />
      <circle className="fill-gate-ink" cx="56" cy="58" r="2.5" />
      <path
        className="fill-none stroke-gate-ink"
        d="M40 68 Q49 79 58 68"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <ellipse className="fill-gate" cx="91" cy="67" rx="3.6" ry="2.3" />
      <ellipse className="fill-gate" cx="117" cy="67" rx="3.6" ry="2.3" />
      <circle className="fill-gate-ink" cx="97" cy="58" r="2.5" />
      <circle className="fill-gate-ink" cx="111" cy="58" r="2.5" />
      <path
        className="fill-none stroke-gate-ink"
        d="M95 68 Q104 79 113 68"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <path
        className="fill-gate-ink"
        d="M100 34 Q100.72 37.28 104 38 Q100.72 38.72 100 42 Q99.28 38.72 96 38 Q99.28 37.28 100 34Z"
      />
      <rect
        className="fill-paper stroke-gate-ink"
        x="26"
        y="100"
        width="108"
        height="34"
        rx="17"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <text
        className="fill-gate-ink font-mincho font-extrabold"
        x="80"
        y="120"
        fontSize={12.5}
        textAnchor="middle"
      >
        {label}
      </text>
      <text
        className="fill-gate-ink font-mono font-semibold"
        x="80"
        y="129.5"
        fontSize={5.4}
        letterSpacing={1.2}
        textAnchor="middle"
      >
        {caption}
      </text>
    </>
  ),
  // A cloud with corner quotes.
  oneWord: (label, caption) => (
    <>
      <g transform="translate(0 10)">
        <path
          className="fill-white stroke-white"
          d="M44 112 A24 24 0 0 1 40 66 A28 28 0 0 1 86 40 A26 26 0 0 1 128 70 A22 22 0 0 1 118 112 Z"
          strokeWidth={18}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          className="fill-paper stroke-gate-ink"
          d="M44 112 A24 24 0 0 1 40 66 A28 28 0 0 1 86 40 A26 26 0 0 1 128 70 A22 22 0 0 1 118 112 Z"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <path
          className="fill-none stroke-gate"
          d="M50 66 L50 55 L63 55"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="fill-none stroke-gate"
          d="M114 86 L114 97 L101 97"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          className="fill-gate-ink font-mincho font-extrabold"
          x="82"
          y="83"
          fontSize={17}
          textAnchor="middle"
        >
          {label}
        </text>
        <text
          className="fill-gate-ink font-mono font-semibold"
          x="72"
          y="101"
          fontSize={6}
          letterSpacing={1.2}
          textAnchor="middle"
        >
          {caption}
        </text>
        <path
          className="fill-gate-ink"
          d="M104 49.5 Q104.81 53.19 108.5 54 Q104.81 54.81 104 58.5 Q103.19 54.81 99.5 54 Q103.19 53.19 104 49.5Z"
        />
      </g>
    </>
  ),
  // A postage stamp with a hill and a tower.
  newExperience: (label, caption) => (
    <>
      <g transform="rotate(5 80 80)">
        <path
          className="fill-white stroke-white"
          d="M34 22 L36.97 22 A3.6 3.6 0 0 0 44.17 22 L50.11 22 A3.6 3.6 0 0 0 57.31 22 L63.26 22 A3.6 3.6 0 0 0 70.46 22 L76.4 22 A3.6 3.6 0 0 0 83.6 22 L89.54 22 A3.6 3.6 0 0 0 96.74 22 L102.69 22 A3.6 3.6 0 0 0 109.89 22 L115.83 22 A3.6 3.6 0 0 0 123.03 22 L126 22 L126 24.84 A3.6 3.6 0 0 0 126 32.04 L126 37.73 A3.6 3.6 0 0 0 126 44.93 L126 50.62 A3.6 3.6 0 0 0 126 57.82 L126 63.51 A3.6 3.6 0 0 0 126 70.71 L126 76.4 A3.6 3.6 0 0 0 126 83.6 L126 89.29 A3.6 3.6 0 0 0 126 96.49 L126 102.18 A3.6 3.6 0 0 0 126 109.38 L126 115.07 A3.6 3.6 0 0 0 126 122.27 L126 127.96 A3.6 3.6 0 0 0 126 135.16 L126 138 L123.03 138 A3.6 3.6 0 0 0 115.83 138 L109.89 138 A3.6 3.6 0 0 0 102.69 138 L96.74 138 A3.6 3.6 0 0 0 89.54 138 L83.6 138 A3.6 3.6 0 0 0 76.4 138 L70.46 138 A3.6 3.6 0 0 0 63.26 138 L57.31 138 A3.6 3.6 0 0 0 50.11 138 L44.17 138 A3.6 3.6 0 0 0 36.97 138 L34 138 L34 135.16 A3.6 3.6 0 0 0 34 127.96 L34 122.27 A3.6 3.6 0 0 0 34 115.07 L34 109.38 A3.6 3.6 0 0 0 34 102.18 L34 96.49 A3.6 3.6 0 0 0 34 89.29 L34 83.6 A3.6 3.6 0 0 0 34 76.4 L34 70.71 A3.6 3.6 0 0 0 34 63.51 L34 57.82 A3.6 3.6 0 0 0 34 50.62 L34 44.93 A3.6 3.6 0 0 0 34 37.73 L34 32.04 A3.6 3.6 0 0 0 34 24.84Z"
          strokeWidth={18}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          className="fill-paper stroke-gate-ink"
          d="M34 22 L36.97 22 A3.6 3.6 0 0 0 44.17 22 L50.11 22 A3.6 3.6 0 0 0 57.31 22 L63.26 22 A3.6 3.6 0 0 0 70.46 22 L76.4 22 A3.6 3.6 0 0 0 83.6 22 L89.54 22 A3.6 3.6 0 0 0 96.74 22 L102.69 22 A3.6 3.6 0 0 0 109.89 22 L115.83 22 A3.6 3.6 0 0 0 123.03 22 L126 22 L126 24.84 A3.6 3.6 0 0 0 126 32.04 L126 37.73 A3.6 3.6 0 0 0 126 44.93 L126 50.62 A3.6 3.6 0 0 0 126 57.82 L126 63.51 A3.6 3.6 0 0 0 126 70.71 L126 76.4 A3.6 3.6 0 0 0 126 83.6 L126 89.29 A3.6 3.6 0 0 0 126 96.49 L126 102.18 A3.6 3.6 0 0 0 126 109.38 L126 115.07 A3.6 3.6 0 0 0 126 122.27 L126 127.96 A3.6 3.6 0 0 0 126 135.16 L126 138 L123.03 138 A3.6 3.6 0 0 0 115.83 138 L109.89 138 A3.6 3.6 0 0 0 102.69 138 L96.74 138 A3.6 3.6 0 0 0 89.54 138 L83.6 138 A3.6 3.6 0 0 0 76.4 138 L70.46 138 A3.6 3.6 0 0 0 63.26 138 L57.31 138 A3.6 3.6 0 0 0 50.11 138 L44.17 138 A3.6 3.6 0 0 0 36.97 138 L34 138 L34 135.16 A3.6 3.6 0 0 0 34 127.96 L34 122.27 A3.6 3.6 0 0 0 34 115.07 L34 109.38 A3.6 3.6 0 0 0 34 102.18 L34 96.49 A3.6 3.6 0 0 0 34 89.29 L34 83.6 A3.6 3.6 0 0 0 34 76.4 L34 70.71 A3.6 3.6 0 0 0 34 63.51 L34 57.82 A3.6 3.6 0 0 0 34 50.62 L34 44.93 A3.6 3.6 0 0 0 34 37.73 L34 32.04 A3.6 3.6 0 0 0 34 24.84Z"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <rect className="fill-gate-soft" x="44" y="32" width="72" height="60" />
        <circle
          className="fill-gate stroke-gate-ink"
          cx="60"
          cy="50"
          r="7"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          className="stroke-gate-ink"
          d="M96 42 L96 74"
          strokeWidth={2.6}
          strokeLinecap="round"
        />
        <ellipse className="fill-gate-ink" cx="96" cy="57" rx="5.6" ry="3.2" />
        <path
          className="fill-gate stroke-gate-ink"
          d="M44.5 92 L44.5 86 Q62 68 80 80 Q98 60 115.5 84 L115.5 92 Z"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          className="fill-gate-ink"
          d="M78 42 Q78.72 45.28 82 46 Q78.72 46.72 78 50 Q77.28 46.72 74 46 Q77.28 45.28 78 42Z"
        />
        <rect
          className="fill-none stroke-gate-ink"
          x="44"
          y="32"
          width="72"
          height="96"
          strokeWidth={2}
        />
        <path className="stroke-gate-ink" d="M44 92 L116 92" strokeWidth={2} />
        <text
          className="fill-gate-ink font-mincho font-extrabold"
          x="80"
          y="113"
          fontSize={16}
          textAnchor="middle"
        >
          {label}
        </text>
        <text
          className="fill-gate-ink font-mono font-semibold"
          x="80"
          y="123.5"
          fontSize={5.2}
          letterSpacing={0.8}
          textAnchor="middle"
        >
          {caption}
        </text>
      </g>
    </>
  ),
}

// The sticker of a mission (one drawing per kind of mission, see shared/lib/missionSticker).
// A picture only: the screen that shows it says what it is.
export function MissionSticker({ kind, locked = false, className }: MissionStickerProps) {
  const { label, caption } = ja.missionSticker.face[kind]
  return (
    <svg
      viewBox="0 0 160 160"
      aria-hidden="true"
      className={`block aspect-square w-full drop-shadow-sm drop-shadow-ink/20 select-none ${
        locked ? 'opacity-45 grayscale' : ''
      } ${className ?? ''}`}
    >
      {ART[kind](label, caption)}
    </svg>
  )
}
