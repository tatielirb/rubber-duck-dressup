// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

type CapLook = {
  fill: string
  edge: string
  badge: string
  badgeEdge: string
  letter: string
  glyph: string
  shield?: boolean
}

function plumberCap(id: string, { fill, edge, badge, badgeEdge, letter, glyph, shield }: CapLook): Accessory {
  return {
    id,
    slot: 'head',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round" transform="translate(0 -3)">
        <path
          d="M-3.5 16.5C-3 12 3 10.5 8 8.5C8.5 -3.5 16 -8 27 -8C37 -8 42 -2 43 5C48 5 49 12 43 15.5Q28 12.5 15 16.5C9.5 20 0 20 -3.5 16.5Z"
          fill={fill}
          stroke={edge}
          strokeWidth="1.2"
        />
        <path d="M7.5 10.5C14 13.5 22 14 34 11.5" fill="none" stroke={edge} strokeWidth="0.9" opacity="0.6" />
        {shield ? (
          <path
            d="M21 -3.2L26.4 -1.4V4.2Q26.4 8 21 10Q15.6 8 15.6 4.2V-1.4Z"
            fill={badge}
            stroke={badgeEdge}
            strokeWidth="0.9"
          />
        ) : (
          <ellipse cx="21" cy="3.2" rx="5.4" ry="5.8" fill={badge} stroke={badgeEdge} strokeWidth="0.9" />
        )}
        <path
          d={glyph}
          transform="translate(21 3.2) skewX(-10) scale(1.5) translate(-19 -5.5)"
          fill="none"
          stroke={letter}
          strokeWidth="1"
        />
      </g>
    ),
  }
}

export const mariocap = plumberCap('mariocap', {
  fill: '#e52521',
  edge: '#9d1512',
  badge: '#ffffff',
  badgeEdge: '#c9ced6',
  letter: '#e52521',
  glyph: 'M16.9 7.4V3.6L19 5.9L21.1 3.6V7.4',
})

export const luigicap = plumberCap('luigicap', {
  fill: '#2f9e44',
  edge: '#1d6b2e',
  badge: '#ffffff',
  badgeEdge: '#c9ced6',
  letter: '#2f9e44',
  glyph: 'M17.6 3.5V7.2H20.4',
})

export const wariocap = plumberCap('wariocap', {
  fill: '#ffd43b',
  edge: '#b8860b',
  badge: '#ffffff',
  badgeEdge: '#c9ced6',
  letter: '#7048e8',
  glyph: 'M16.6 3.6L17.8 7.4L19 4.9L20.2 7.4L21.4 3.6',
})

export const waluigicap = plumberCap('waluigicap', {
  fill: '#5f3dc4',
  edge: '#3b2490',
  badge: '#ffd43b',
  badgeEdge: '#b8860b',
  letter: '#5f3dc4',
  glyph: 'M17.6 7.3V3.6H20.6',
})

export const firefightercap = plumberCap('firefightercap', {
  fill: '#c92a2a',
  edge: '#8f1d1d',
  badge: '#ffd43b',
  badgeEdge: '#b8860b',
  letter: '#c92a2a',
  glyph:
    'M19 3.1C20.9 4.7 21.3 6 20.5 7.3Q19 8.3 17.5 7.3C16.7 6.2 17.3 5.3 18.2 4.5C18.3 5.3 18.7 5.5 19 5.1C19.3 4.5 19.2 3.9 19 3.1Z',
  shield: true,
})
