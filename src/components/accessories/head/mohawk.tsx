// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { rad } from '../shared/geometry'

const polar = (r: number, deg: number) => [25 + r * Math.cos(rad(deg)), 21 + r * Math.sin(rad(deg))] as const

const rainbow = [
  ['#ff4d4d', '#c92a2a'],
  ['#ff922b', '#d9480f'],
  ['#ffd43b', '#e8a500'],
  ['#51cf66', '#2b8a3e'],
  ['#4dabf7', '#1c6ed5'],
  ['#9775fa', '#6741d9'],
  ['#f783ac', '#c2255c'],
] as const

const mohawkSpikes = Array.from({ length: 11 }, (_, index) => {
  const angle = -145 + index * 11.5
  const length = 7 + 7 * Math.sin((Math.PI * index) / 10)
  const points = [polar(14.6, angle - 5.5), polar(15 + length, angle + 8), polar(14.6, angle + 5.5)]
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`
})

const mohawk: Accessory = {
  id: 'mohawk',
  slot: 'head',
  art: (
    <g strokeLinejoin="round">
      {mohawkSpikes.map((d, index) => (
        <path
          key={d}
          d={d}
          fill={rainbow[index % rainbow.length][0]}
          stroke={rainbow[index % rainbow.length][1]}
          strokeWidth="1"
        />
      ))}
    </g>
  ),
}

export default mohawk
