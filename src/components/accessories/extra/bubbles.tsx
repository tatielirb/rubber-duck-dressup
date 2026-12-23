// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const bubbleSpots = [
  [50, 12, 5],
  [57, 26, 3.4],
  [47, 27, 2.4],
  [54, 2, 2.6],
  [4, 8, 3],
  [60, 14, 2],
] as const

const bubbles: Accessory = {
  id: 'bubbles',
  slot: 'extra',
  art: (
    <g>
      {bubbleSpots.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill="#bfe9ff" fillOpacity="0.4" stroke="#6fc3ee" strokeWidth="0.9" />
          <circle cx={x - r * 0.38} cy={y - r * 0.38} r={r * 0.24} fill="#fff" opacity="0.95" />
        </g>
      ))}
    </g>
  ),
}

export default bubbles
