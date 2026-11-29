import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { NotificationList } from '@/features/mypage/components/NotificationList'
import { Link, useNavigate } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { CompanionRecordList } from '@/features/mypage/components/CompanionRecordList'
import { ParticipationList } from '@/features/mypage/components/ParticipationList'
import { MENU_ROW_ID, type MenuPanel } from '@/features/mypage/menuPanels'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { useAuthStore } from '@/shared/stores/authStore'
import type { MySummary, User } from '@/shared/types/me'
import { BellIcon } from '@/shared/ui/icons/BellIcon'
import { ChevronRightIcon } from '@/shared/ui/icons/ChevronRightIcon'
import { LockIcon } from '@/shared/ui/icons/LockIcon'
import { LogoutIcon } from '@/shared/ui/icons/LogoutIcon'
import { PenIcon } from '@/shared/ui/icons/PenIcon'
import { PeopleIcon } from '@/shared/ui/icons/PeopleIcon'
import { TicketIcon } from '@/shared/ui/icons/TicketIcon'

export interface MenuListProps {
  summary: MySummary
  /** How I am logged in: a guest is told that logging out leaves the account behind. */
  provider: User['provider']
  /** Which lists are open. Kept by the screen, so the stats card can open one too. */
  open: Record<MenuPanel, boolean>
  onToggle: (panel: MenuPanel) => void
}

const ROW_CLASS =
  'flex min-h-[54px] w-full items-center gap-3 border-b border-line px-1 py-3.5 text-left'

interface RowBodyProps {
  icon: ReactNode
  label: string
  value?: number
  chevron?: ReactNode
}

// Icon, label, value and chevron of a menu row (Figma: S15 ListRow).
function RowBody({ icon, label, value, chevron }: RowBodyProps) {
  return (
    <>
      <span className="shrink-0 text-ink-muted">{icon}</span>
      <span className="min-w-0 flex-1 text-[15px] leading-[1.65] break-words text-ink">
        {label}
      </span>
      {value !== undefined && (
        <span className="shrink-0 text-[13px] leading-[1.6] whitespace-nowrap text-ink-faint">
          {value}
        </span>
      )}
      {chevron}
    </>
  )
}

const CHEVRON = 'size-[18px] shrink-0 text-ink-faint'

export function MenuList({ summary, provider, open, onToggle }: MenuListProps) {
  const { menu: copy } = ja.myPage
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const participationsOpen = open.participations
  const panelId = useId()
  const companionsOpen = open.companions
  const companionsPanelId = useId()
  const notificationsOpen = open.notifications
  const notificationsPanelId = useId()
  // The logout row asks first; `cameBack` tells that the question was just closed.
  const [confirmingLogout, setConfirmingLogout] = useState(false)
  const [cameBack, setCameBack] = useState(false)

  const loggingOut = useRef(false)

  // Leave first, then log out: with the token gone while /me is still open, the login guard
  // would send the user to /login?redirect=/me instead of home. So the token is cleared when
  // this screen has really closed. Waiting for navigate() is not enough: it resolves while the
  // home page (a lazy route) may still be a pending render.
  useEffect(
    () => () => {
      if (!loggingOut.current) return
      useAuthStore.getState().logout()
      // Nothing of this user may stay in the cache for the next login.
      queryClient.clear()
    },
    [queryClient],
  )

  const logout = () => {
    if (loggingOut.current) return
    loggingOut.current = true
    void navigate(paths.home(), { replace: true })
  }

  return (
    <ul>
      <li id={MENU_ROW_ID.participations} className="scroll-mt-4">
        <button
          type="button"
          aria-expanded={participationsOpen}
          aria-controls={panelId}
          onClick={() => onToggle('participations')}
          className={ROW_CLASS}
        >
          <RowBody
            icon={<PeopleIcon />}
            label={copy.participations}
            value={summary.participatedEventCount}
            chevron={
              <ChevronRightIcon
                className={`${CHEVRON} motion-safe:transition-transform ${
                  participationsOpen ? 'rotate-90' : ''
                }`}
              />
            }
          />
        </button>
        <div id={panelId}>{participationsOpen && <ParticipationList />}</div>
      </li>
      <li id={MENU_ROW_ID.companions} className="scroll-mt-4">
        <button
          type="button"
          aria-expanded={companionsOpen}
          aria-controls={companionsPanelId}
          onClick={() => onToggle('companions')}
          className={ROW_CLASS}
        >
          <RowBody
            icon={<PenIcon />}
            label={copy.companions}
            value={summary.companionCount}
            chevron={
              <ChevronRightIcon
                className={`${CHEVRON} motion-safe:transition-transform ${
                  companionsOpen ? 'rotate-90' : ''
                }`}
              />
            }
          />
        </button>
        <div id={companionsPanelId}>{companionsOpen && <CompanionRecordList />}</div>
      </li>
      <li id={MENU_ROW_ID.notifications} className="scroll-mt-4">
        <button
          type="button"
          aria-expanded={notificationsOpen}
          aria-controls={notificationsPanelId}
          onClick={() => onToggle('notifications')}
          className={ROW_CLASS}
        >
          <RowBody
            icon={<BellIcon />}
            label={copy.notifications}
            chevron={
              <ChevronRightIcon
                className={`${CHEVRON} motion-safe:transition-transform ${
                  notificationsOpen ? 'rotate-90' : ''
                }`}
              />
            }
          />
        </button>
        <div id={notificationsPanelId}>{notificationsOpen && <NotificationList />}</div>
      </li>
      <li>
        <Link to={paths.tickets()} className={ROW_CLASS}>
          <RowBody
            icon={<TicketIcon />}
            label={copy.tickets}
            chevron={<ChevronRightIcon className={CHEVRON} />}
          />
        </Link>
      </li>
      <li>
        <Link to={paths.privacy()} className={ROW_CLASS}>
          <RowBody
            icon={<LockIcon className="size-[22px]" />}
            label={ja.privacy.title}
            chevron={<ChevronRightIcon className={CHEVRON} />}
          />
        </Link>
      </li>
      <li>
        {confirmingLogout ? (
          // Asked first. A guest account cannot be entered again after logging out, so its
          // cards and badges are out of reach: the guest is told before answering.
          <div
            role="group"
            aria-label={copy.logout}
            className="flex flex-col gap-3 border-b border-line px-1 py-3.5"
          >
            <div className="flex flex-col gap-1">
              <p className="text-[15px] leading-[1.65] font-bold text-ink">{copy.logoutConfirm}</p>
              {provider === 'demo' && (
                <p className="text-[13px] leading-[1.6] text-danger">{copy.logoutGuestNote}</p>
              )}
            </div>
            <div className="flex gap-2">
              {/* Focused first: a second Enter on the logout row must not log out. */}
              <button
                type="button"
                autoFocus
                onClick={() => {
                  setCameBack(true)
                  setConfirmingLogout(false)
                }}
                className="h-11 flex-1 rounded-[10px] border border-line text-[13px] leading-normal font-bold text-ink"
              >
                {copy.logoutNo}
              </button>
              <button
                type="button"
                onClick={logout}
                className="h-11 flex-1 rounded-[10px] bg-danger text-[13px] leading-normal font-bold text-surface"
              >
                {copy.logoutYes}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            autoFocus={cameBack}
            onClick={() => setConfirmingLogout(true)}
            className={ROW_CLASS}
          >
            <RowBody icon={<LogoutIcon />} label={copy.logout} />
          </button>
        )}
      </li>
    </ul>
  )
}
