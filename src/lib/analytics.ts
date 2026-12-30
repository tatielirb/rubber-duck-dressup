// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { DuckEventHandler } from '@/components/DressUpDuck'

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void }
  }
}

export const track: DuckEventHandler = (event, data) => window.umami?.track(event, data)
