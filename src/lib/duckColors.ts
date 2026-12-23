// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
export type DuckColors = { body: string; edge: string; shine: string; mark: string; eyeRing?: string }

export const duckColors = {
  yellow: { body: '#FFD60A', edge: '#D99A00', shine: '#FFF3A0', mark: '#6B4200' },
  pink: { body: '#FF9CC8', edge: '#D9578F', shine: '#FFDDEE', mark: '#7A1F4B' },
  blue: { body: '#5DB7FF', edge: '#2B7FD1', shine: '#CFEAFF', mark: '#0F3F73' },
  purple: { body: '#9778F5', edge: '#6A47D6', shine: '#D9CCFF', mark: '#2E1E73' },
  green: { body: '#62D68C', edge: '#2F9E5E', shine: '#CCF5DB', mark: '#14532D' },
  white: { body: '#FFFFFF', edge: '#B8BFD3', shine: '#E4E8F4', mark: '#4A5068' },
  black: { body: '#2E3240', edge: '#9AA3BC', shine: '#6A7389', mark: '#E4E8F5', eyeRing: '#FFFFFF' },
} as const satisfies Record<string, DuckColors>

export type DuckColorId = keyof typeof duckColors

export const duckColorIds = Object.keys(duckColors) as DuckColorId[]
