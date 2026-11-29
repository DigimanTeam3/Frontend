import { ja } from '@/shared/i18n/ja'

export interface EmojiAvatarProps {
  emoji: string
  /** The size of the round avatar and of the emoji in it (Tailwind classes). */
  className: string
}

/**
 * The emoji a person chose instead of a profile photo, as text in the round avatar. Where a
 * person's avatar is drawn: the emoji when there is one, else the photo, else the initial.
 */
export function EmojiAvatar({ emoji, className }: EmojiAvatarProps) {
  const names: Record<string, string> = ja.avatarEmoji.names
  return (
    <span
      role="img"
      aria-label={ja.avatarEmoji.label(names[emoji] ?? emoji)}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-exhibit-soft leading-none ${className}`}
    >
      {emoji}
    </span>
  )
}
