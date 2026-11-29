import type { HomeCategory } from '@/features/events/lib/popup'

// 無料 stamp: one ink on every ticket, whatever the category. Dark ink, slightly see-through like a
// rubber stamp; pink stays for the gate (GATE, 改札する).
export const FREE_STAMP = 'border-ink text-ink opacity-80'

// Japanese titles break between phrases (auto-phrase). Browsers without it (Safari) break only
// at spaces and punctuation instead of inside a word, and a word longer than the line still wraps.
export const JA_TITLE_BREAK =
  'break-keep [overflow-wrap:anywhere] supports-[word-break:auto-phrase]:[word-break:auto-phrase]'

// Ticket paper and print colors per category (Figma: Concept 切符 / kippu category colors).
// Full class names so Tailwind can find them.
export const TICKET_COLORS: Record<
  HomeCategory,
  { paper: string; text: string; border: string; bar: string }
> = {
  festival: {
    paper: 'bg-kippu-festival-paper',
    text: 'text-kippu-festival',
    border: 'border-kippu-festival',
    bar: 'bg-kippu-festival',
  },
  exhibition: {
    paper: 'bg-kippu-exhibit-paper',
    text: 'text-kippu-exhibit',
    border: 'border-kippu-exhibit',
    bar: 'bg-kippu-exhibit',
  },
  performance: {
    paper: 'bg-kippu-stage-paper',
    text: 'text-kippu-stage',
    border: 'border-kippu-stage',
    bar: 'bg-kippu-stage',
  },
  // Pop-up stores: the gate pink (filled pink for decoration, the darker ink for text).
  popup: {
    paper: 'bg-gate-soft',
    text: 'text-gate-ink',
    border: 'border-gate-ink',
    bar: 'bg-gate',
  },
}
