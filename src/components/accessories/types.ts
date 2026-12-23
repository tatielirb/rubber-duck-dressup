import type { ReactNode } from 'react'

export type Slot = 'head' | 'face' | 'neck' | 'extra'
export type Accessory = { id: string; slot: Slot; art: ReactNode; behind?: boolean }
