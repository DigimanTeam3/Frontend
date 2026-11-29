import { StickerFace } from '@/shared/ui/StickerFace'
import { stickerName } from '@/shared/lib/stickerName'
import { stickerBoxStyle, type DrawnSticker } from '@/shared/lib/stickers'

export interface CardStickersProps {
  stickers: DrawnSticker[]
}

// The badge stickers of a saved card (S14): pictures only, nothing to select or move. Goes
// inside <PolaroidCard>, like the StickerLayer of the completion screen.
export function CardStickers({ stickers }: CardStickersProps) {
  return stickers.map((sticker) => (
    <div
      key={sticker.type}
      role="img"
      aria-label={stickerName(sticker.type)}
      className="pointer-events-none absolute -translate-1/2"
      style={stickerBoxStyle(sticker)}
    >
      <StickerFace type={sticker.type} tilt={sticker.tilt} />
    </div>
  ))
}
