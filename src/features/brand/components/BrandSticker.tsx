import { initialOf, safeImageUrl, stickerColor } from '@/features/brand/lib/brandText'
import type { BrandSticker as BrandStickerData } from '@/shared/types/brand'

export interface BrandStickerProps {
  sticker: BrandStickerData
  /** Width and height in px. */
  size: number
  /** Degrees, clockwise. */
  tilt?: number
}

// A die-cut round sticker with a white edge. Without an image it prints the first letter.
// Decoration only: the name is written next to it by the caller.
export function BrandSticker({ sticker, size, tilt = 0 }: BrandStickerProps) {
  const imageUrl = safeImageUrl(sticker.imageUrl)
  const name = sticker.nameJa ?? sticker.name

  return (
    <span
      aria-hidden="true"
      className="block shrink-0 rounded-full bg-surface p-[3px] shadow-[0_2px_6px_rgba(26,29,38,0.18)]"
      style={{ width: size, height: size, rotate: `${tilt}deg` }}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="size-full rounded-full object-contain"
        />
      ) : (
        <span
          className={`relative flex size-full items-center justify-center rounded-full ${stickerColor(sticker.id)}`}
        >
          <span className="absolute inset-[3px] rounded-full border border-dashed border-current opacity-50" />
          <span
            className="font-mincho leading-none font-extrabold"
            style={{ fontSize: Math.round(size * 0.42) }}
          >
            {initialOf(name)}
          </span>
        </span>
      )}
    </span>
  )
}
