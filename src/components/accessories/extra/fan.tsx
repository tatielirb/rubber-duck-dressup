// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { rad } from '../shared/geometry'

const fanPivot = [13, 58.6] as const

const fanPoint = (radius: number, deg: number) =>
  `${(fanPivot[0] + radius * Math.cos(rad(deg))).toFixed(1)} ${(fanPivot[1] + radius * Math.sin(rad(deg))).toFixed(1)}`

const fanBlades = Array.from({ length: 7 }, (_, index) => {
  const from = -160 + index * 20
  return `M${fanPivot[0]} ${fanPivot[1]}L${fanPoint(19, from)}A19 19 0 0 1 ${fanPoint(19, from + 20)}Z`
})

const fan: Accessory = {
  id: 'fan',
  slot: 'extra',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M13 58.6V63.4" stroke="#e8a500" strokeWidth="1.6" />
      <circle cx="13" cy="63.8" r="1.2" fill="#ff6b9a" />
      {fanBlades.map((d, index) => (
        <path key={d} d={d} fill={index % 2 ? '#ffc2d9' : '#ff8fb8'} stroke="#c2255c" strokeWidth="0.8" />
      ))}
      <path
        d={`M${fanPoint(19, -160)}A19 19 0 0 1 ${fanPoint(19, -20)}`}
        fill="none"
        stroke="#e8a500"
        strokeWidth="1.6"
      />
      <circle cx="13" cy="58.6" r="1.5" fill="#ffd43b" stroke="#b8860b" strokeWidth="0.8" />
    </g>
  ),
}

export default fan
