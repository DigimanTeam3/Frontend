import { useState } from 'react'
import { useMeQuery, useMySummaryQuery } from '@/features/mypage/api'
import { BadgeSection } from '@/features/mypage/components/BadgeSection'
import { CardSection } from '@/features/mypage/components/CardSection'
import { FavoriteSection } from '@/features/mypage/components/FavoriteSection'
import { MenuList } from '@/features/mypage/components/MenuList'
import { MENU_ROW_ID, type MenuPanel } from '@/features/mypage/menuPanels'
import { ProfileBlock } from '@/features/mypage/components/ProfileBlock'
import { StatsCard, type StatsTarget } from '@/features/mypage/components/StatsCard'
import { ja } from '@/shared/i18n/ja'
import { apiErrorCode } from '@/shared/api/errors'
import { State } from '@/shared/ui/State'

// My Page (/me, Figma: S15 My Page): profile, counts, badges, memory cards, bookmarks and the menu. The
// profile and the counts decide the whole screen; the badges, cards and participations load and
// fail on their own.
const CARD_SECTION_ID = 'mypage-cards'

export function MyPageScreen() {
  // Which menu lists are open. Here, so a count of the stats card can open one.
  const [open, setOpen] = useState<Record<MenuPanel, boolean>>({
    participations: false,
    companions: false,
    notifications: false,
  })
  // A count of the stats card was tapped: open the list behind it and bring it into view.
  const showList = (target: StatsTarget) => {
    if (target !== 'cards') setOpen((now) => ({ ...now, [target]: true }))
    const id = target === 'cards' ? CARD_SECTION_ID : MENU_ROW_ID[target]
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // After this render, when the opened list has its height.
    requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    })
  }
  const meQuery = useMeQuery()
  const summaryQuery = useMySummaryQuery()
  const user = meQuery.data
  const summary = summaryQuery.data

  // Only without data: a failed background refetch must not close a page that is already on
  // screen.
  if ((!user || !summary) && (meQuery.isError || summaryQuery.isError)) {
    // Sign-in trouble has its own copy; network and server errors share the generic one.
    const code = apiErrorCode(meQuery.error ?? summaryQuery.error)
    const copy = code === 'UNAUTHORIZED' ? ja.myPage.errors.UNAUTHORIZED : ja.myPage.errors.UNKNOWN
    const retry = () => {
      if (meQuery.isError) void meQuery.refetch()
      if (summaryQuery.isError) void summaryQuery.refetch()
    }
    return (
      <section className="flex flex-1 flex-col">
        <h1 className="sr-only">{ja.myPage.screenName}</h1>
        <State
          kind="error"
          title={copy.title}
          body={copy.body}
          onRetry={retry}
          className="my-auto"
        />
      </section>
    )
  }

  if (!user || !summary) {
    return (
      <section className="flex flex-1 flex-col">
        <h1 className="sr-only">{ja.myPage.screenName}</h1>
        <State kind="loading" />
      </section>
    )
  }

  return (
    <section className="flex flex-1 flex-col gap-6 pb-[calc(env(safe-area-inset-bottom)+96px)]">
      <ProfileBlock user={user} />
      <StatsCard summary={summary} onPick={showList} />
      <BadgeSection />
      <div id={CARD_SECTION_ID} className="scroll-mt-4">
        <CardSection />
      </div>
      <FavoriteSection />
      <MenuList
        summary={summary}
        provider={user.provider}
        open={open}
        onToggle={(panel) => setOpen((now) => ({ ...now, [panel]: !now[panel] }))}
      />
    </section>
  )
}
