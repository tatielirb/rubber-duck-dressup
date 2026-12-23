// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { bezier } from '../shared/geometry'

const chainCurve = [
  [12, 35],
  [25, 50],
  [39, 34],
] as const

const chainLinks = Array.from({ length: 10 }, (_, index) => bezier(0.05 + (index * 0.9) / 9, ...chainCurve))

const goldchain: Accessory = {
  id: 'goldchain',
  slot: 'neck',
  art: (
    <g>
      {chainLinks.map(({ x, y, angle }, index) => (
        <ellipse
          key={index}
          cx={x}
          cy={y}
          rx={index % 2 ? 1.4 : 2.7}
          ry={index % 2 ? 2.7 : 1.4}
          transform={`rotate(${angle} ${x} ${y})`}
          fill="none"
          stroke="#a86f00"
          strokeWidth="2.3"
        />
      ))}
      {chainLinks.map(({ x, y, angle }, index) => (
        <ellipse
          key={index}
          cx={x}
          cy={y}
          rx={index % 2 ? 1.4 : 2.7}
          ry={index % 2 ? 2.7 : 1.4}
          transform={`rotate(${angle} ${x} ${y})`}
          fill="none"
          stroke="#ffd43b"
          strokeWidth="1"
        />
      ))}
      <circle cx="25" cy="47.2" r="3.6" fill="#ffd43b" stroke="#b8860b" strokeWidth="1.1" />
      <circle cx="25" cy="47.2" r="2.1" fill="none" stroke="#e8a500" strokeWidth="0.7" />
      <path d="M23.4 45.6Q24.4 44.8 25.6 44.9" fill="none" stroke="#fff3bf" strokeWidth="0.8" strokeLinecap="round" />
    </g>
  ),
}

export default goldchain
