// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { useCallback, useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const storageKey = 'theme'
const changeEvent = 'theme-change'

function subscribe(callback: () => void) {
  window.addEventListener(changeEvent, callback)
  return () => window.removeEventListener(changeEvent, callback)
}

const read = (): Theme => (document.documentElement.classList.contains('light') ? 'light' : 'dark')

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => 'dark' as Theme)

  const setTheme = useCallback((next: Theme) => {
    document.documentElement.classList.toggle('light', next === 'light')
    document.documentElement.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem(storageKey, next)
    } catch {}
    window.dispatchEvent(new Event(changeEvent))
  }, [])

  return { theme, setTheme }
}
