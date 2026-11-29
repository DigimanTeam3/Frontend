import { eventDetails, toEventSummary } from '@/mocks/data/events'
import { isFavorite } from '@/mocks/data/favorites'
import type { BrandDetail } from '@/shared/types/brand'

// Made-up pop-up brands for the brand page (S21). Brand 1 runs event 13 (its `brandId`);
// brand 2 has no open event and no mission, so the empty sections show.
type MockBrand = Omit<BrandDetail, 'events'> & { eventIds: number[] }

const brands: MockBrand[] = [
  {
    id: 1,
    name: '말랑마켓',
    nameJa: 'マルランマーケット',
    logoUrl: null,
    description:
      '말랑말랑한 캐릭터 굿즈를 만드는 서울의 작은 브랜드입니다. 팝업마다 그 동네에서만 받을 수 있는 스티커를 준비합니다.',
    descriptionJa:
      'ふわふわのキャラクターグッズを作る、ソウルの小さなブランドです。ポップアップごとに、その街でしかもらえないステッカーを用意しています。',
    eventIds: [13],
    missions: [
      {
        id: 501,
        eventId: 13,
        title: '포토존에서 캐릭터와 사진 찍기',
        titleJa: 'フォトスポットでキャラクターと写真を撮る',
        description: '입구의 대형 말랑이 앞에서 사진을 찍어 주세요.',
        descriptionJa: '入口の大きなマルランの前で写真を撮ってください。',
        verificationMethod: 'photo',
        stickerId: 601,
      },
      {
        id: 502,
        eventId: 13,
        title: '마음에 든 굿즈 한 줄 소개',
        titleJa: '気に入ったグッズをひとことで紹介',
        description: null,
        descriptionJa: null,
        verificationMethod: 'text',
        stickerId: 602,
      },
    ],
    stickers: [
      { id: 601, name: '말랑이 스티커', nameJa: 'マルランのステッカー', imageUrl: null },
      { id: 602, name: '홍대 한정 스티커', nameJa: '弘大限定ステッカー', imageUrl: null },
    ],
  },
  {
    id: 2,
    name: '소담찻집',
    nameJa: 'ソダム茶房',
    logoUrl: null,
    description: '한국 전통차를 가볍게 즐길 수 있게 만드는 찻집 브랜드입니다.',
    descriptionJa: null,
    eventIds: [],
    missions: [],
    stickers: [{ id: 611, name: '유자차 스티커', nameJa: 'ゆず茶のステッカー', imageUrl: null }],
  },
]

/** The brand in the answer shape of GET /api/brands/{brandId}, or undefined when there is none. */
export function findBrand(brandId: number, request: Request): BrandDetail | undefined {
  const brand = brands.find((item) => item.id === brandId)
  if (!brand) return undefined
  const now = Date.now()
  const { eventIds, ...rest } = brand
  const events = eventDetails
    .filter((event) => eventIds.includes(event.id) && new Date(event.endDate).getTime() >= now)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .map((event) => ({ ...toEventSummary(event), isFavorite: isFavorite(request, event.id) }))
  return { ...rest, events }
}
