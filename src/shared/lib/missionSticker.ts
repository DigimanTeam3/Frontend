import type { Mission } from '@/shared/types/mission'

/** The stickers a mission can give: one drawing each (src/shared/ui/MissionSticker.tsx). */
export const MISSION_STICKER_KINDS = [
  'photoToday',
  'oneLine',
  'favoriteWork',
  'highlight',
  'photoSpot',
  'recommend',
  'newFind',
  'together',
  'oneWord',
  'newExperience',
] as const

export type MissionStickerKind = (typeof MISSION_STICKER_KINDS)[number]

// TODO(api): a mission carries no key for its kind, only its titles. The server writes the ten
// kinds with fixed titles (「⭐ おすすめしたいもの」 / "⭐ 추천하고 싶은 것"), so the kind is read from
// words of the Japanese or the Korean title. Replace this with the key once the API has one.
// Order matters: 「ひとことで表すと」 must be tried before 「ひとこと感想」.
const WORDS: [MissionStickerKind, string[]][] = [
  ['photoToday', ['今日の一枚', '오늘의 한 장']],
  ['oneWord', ['ひとことで', '한 단어']],
  ['oneLine', ['ひとこと', '한 줄', '感想', '소감']],
  ['favoriteWork', ['お気に入り', '마음에 든', '마음에 드는']],
  ['highlight', ['ハイライト', '하이라이트']],
  ['photoSpot', ['フォトスポット', '포토스팟', '포토존']],
  ['recommend', ['おすすめ', '추천']],
  ['newFind', ['新しい発見', '새로운 발견']],
  ['together', ['いっしょ', '一緒', '함께']],
  ['newExperience', ['新しい体験', '새로운 경험']],
]

/**
 * The sticker of a mission. A title that names none of the ten kinds gets the plain sticker of
 * its answer: the instant photo for a photo mission, the memo pad for a text mission.
 */
export function missionStickerKind(
  mission: Pick<Mission, 'title' | 'titleJa' | 'verificationMethod'>,
): MissionStickerKind {
  const titles = [mission.titleJa ?? '', mission.title]
  const match = WORDS.find(([, words]) =>
    words.some((word) => titles.some((title) => title.includes(word))),
  )
  if (match) return match[0]
  return mission.verificationMethod === 'photo' ? 'photoToday' : 'oneLine'
}

/**
 * The stickers I have from a list of missions: one per kind, in the order of the missions, only
 * from the missions I submitted.
 */
export function earnedMissionStickers(
  missions: Pick<
    Mission,
    'title' | 'titleJa' | 'verificationMethod' | 'mySubmission' | 'sortOrder'
  >[],
): MissionStickerKind[] {
  const kinds = missions
    .filter((mission) => mission.mySubmission !== null)
    .toSorted((a, b) => a.sortOrder - b.sortOrder)
    .map(missionStickerKind)
  return [...new Set(kinds)]
}
