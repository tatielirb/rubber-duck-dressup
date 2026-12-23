// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { ReactNode } from 'react'

export type Slot = 'head' | 'face' | 'neck' | 'extra'
export type Accessory = { id: string; slot: Slot; art: ReactNode; behind?: boolean }
