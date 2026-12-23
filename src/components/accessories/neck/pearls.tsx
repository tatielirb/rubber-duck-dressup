// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const pearlSpots = Array.from({ length: 7 }, (_, index) => {
  const t = 0.1 + (index * 0.8) / 6
  const mix = (a: number, b: number, c: number) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t ** 2 * c
  return [mix(14, 26, 38), mix(34, 47, 34)] as const
})

const pearls: Accessory = {
  id: 'pearls',
  slot: 'neck',
  art: (
    <g>
      {pearlSpots.map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r="2.1" fill="#fff" stroke="#8c86ab" strokeWidth="1" />
      ))}
    </g>
  ),
}

export default pearls
