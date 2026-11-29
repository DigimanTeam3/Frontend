/** Image URL from the API, kept only when it is https (or a path on this site); else null. */
export function safeImageUrl(value: string | null): string | null {
  if (!value) return null
  if (value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\')) return value
  try {
    return new URL(value).protocol === 'https:' ? value : null
  } catch {
    return null
  }
}

/** First letter of a name for the default logo or sticker (handles surrogate pairs). */
export function initialOf(name: string) {
  return Array.from(name.trim())[0] ?? ''
}

// Paper and print colors for default stickers, picked by id so a sticker keeps its color.
const STICKER_COLORS = [
  'bg-gate-soft text-gate-ink',
  'bg-kippu-festival-paper text-kippu-festival',
  'bg-kippu-exhibit-paper text-kippu-exhibit',
  'bg-kippu-stage-paper text-kippu-stage',
] as const

export function stickerColor(id: number) {
  return STICKER_COLORS[Math.abs(id) % STICKER_COLORS.length]
}

// Slight tilts so the sheet looks hand-placed (degrees, clockwise).
const STICKER_TILTS = [-6, 4, -2, 7, -4] as const

export function stickerTilt(index: number) {
  return STICKER_TILTS[index % STICKER_TILTS.length]
}
