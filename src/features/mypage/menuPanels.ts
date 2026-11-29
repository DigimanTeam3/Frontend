/** The rows of the My Page menu that open a list under themselves. */
export type MenuPanel = 'participations' | 'companions' | 'notifications'

/** Ids of those rows, so the stats card can scroll to them. */
export const MENU_ROW_ID: Record<MenuPanel, string> = {
  participations: 'mypage-participations',
  companions: 'mypage-companions',
  notifications: 'mypage-notifications',
}
