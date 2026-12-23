// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { bezier } from '../shared/geometry'

const collarCurve = [
  [11, 37],
  [25, 49],
  [40, 36],
] as const

const collarSpikes = Array.from({ length: 9 }, (_, index) => bezier(0.1 + (index * 0.8) / 8, ...collarCurve))

const punk: Accessory = {
  id: 'punk',
  slot: 'neck',
  art: (
    <g transform="translate(0 -3)" strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M10.6 35.4Q25 47.6 40.2 34.4L40.8 39.2Q25 51.6 10.4 40.2Z"
        fill="#1b1530"
        stroke="#4a4266"
        strokeWidth="1"
      />
      {collarSpikes.map(({ x, y, angle }, index) => (
        <path
          key={index}
          d="M-1.3 0L0 3.8L1.3 0Z"
          transform={`translate(${x} ${y}) rotate(${angle})`}
          fill="#ced4da"
          stroke="#868e96"
          strokeWidth="0.6"
        />
      ))}
      <circle cx="25" cy="48.6" r="0.9" fill="none" stroke="#ced4da" strokeWidth="0.8" />
      <path d="M25 49.4V50.6" stroke="#ced4da" strokeWidth="0.8" />
      <g transform="translate(25 55)">
        <path d="M-3.2 3.2L3.2 -2M3.2 3.2L-3.2 -2" stroke="#fff" strokeWidth="1.6" />
        <circle cx="0" cy="-0.6" r="3.3" fill="#fff" stroke="#adb5bd" strokeWidth="0.6" />
        <rect x="-1.9" y="1" width="3.8" height="2.4" rx="0.8" fill="#fff" />
        <circle cx="-1.2" cy="-0.8" r="0.9" fill="#1b1530" />
        <circle cx="1.2" cy="-0.8" r="0.9" fill="#1b1530" />
      </g>
    </g>
  ),
}

export default punk
