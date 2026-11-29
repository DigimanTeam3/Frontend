import { useEffect } from 'react'

// What the back button of the top bar (TopBar.tsx) knows beyond the address of the screen.

// Pathname of every screen opened in this visit, by its place in the browser history.
// React Router keeps that place in history.state.idx (0 = first entry of this app). Not kept over a reload.
const trail: string[] = []
// The screen that the one on show belongs under, when that screen named one.
let parent: string | undefined

export function historyIndex() {
  return (window.history.state as { idx?: number } | null)?.idx ?? 0
}

/** RootLayout calls this on every screen change. */
export function rememberScreen(pathname: string) {
  trail[historyIndex()] = pathname
}

/** The screen one step back leads to, when it was opened in this visit. */
export function previousScreen(): string | undefined {
  return trail[historyIndex() - 1]
}

/**
 * For a screen that knows its parent only from its data (S08: the companion list of the post's
 * event). Back in the top bar then leads to `path`, not to the previous screen.
 */
export function useParentScreen(path: string | undefined) {
  useEffect(() => {
    parent = path
    return () => {
      parent = undefined
    }
  }, [path])
}

export function parentScreen() {
  return parent
}
