import { useAuthStore } from '@/shared/stores/authStore'

// The text of a mission that is being written, kept for this browser tab: leaving the screen (the
// back button, a look at the event page) and coming back does not lose it. A submitted mission
// has no draft.
// Per user: on a shared phone (a demo booth) the next guest in the same tab must not see the text.
const key = (missionId: number) =>
  `digiman.mission.draft.${useAuthStore.getState().user?.id ?? 0}.${missionId}`

export function readTextDraft(missionId: number) {
  try {
    return sessionStorage.getItem(key(missionId)) ?? ''
  } catch {
    // Storage blocked: there is no draft.
    return ''
  }
}

export function saveTextDraft(missionId: number, text: string) {
  try {
    if (text) sessionStorage.setItem(key(missionId), text)
    else sessionStorage.removeItem(key(missionId))
  } catch {
    // Storage blocked or full: the text stays on this screen only.
  }
}

export function clearTextDraft(missionId: number) {
  saveTextDraft(missionId, '')
}
