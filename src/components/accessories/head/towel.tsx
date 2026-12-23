// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const towel: Accessory = {
  id: 'towel',
  slot: 'head',
  art: (
    <g
      transform="translate(2 0) translate(14.5 9.5) scale(1 0.74) translate(-14.5 -9.5)"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        d="M14.5 9.5Q11 -4 24 -9.5Q38 -14.5 46 -5Q50 3 45 15Q43.5 27 42.2 38.5L36.2 39.8Q35.6 27 33.8 18.5Q31 11.5 22 9.8Q18 9.4 14.5 9.5Z"
        fill="#b794f4"
        stroke="#6d3fb5"
        strokeWidth="1.3"
      />
      <g fill="none" stroke="#8a5cd0" strokeWidth="1">
        <path d="M18 4Q31 -3 46 3M22 -4Q33 -9 45 -5" />
        <path d="M39 12Q40.5 24 40.5 36" />
        <path d="M27 9.2Q36 3 44 8" />
      </g>
      <g fill="#fff">
        {[
          [20, -1],
          [28, -6],
          [37, -9],
          [44, -2],
          [25, 4.5],
          [34, 1],
          [41, 6.5],
          [38, 16],
          [39.8, 25],
          [39.6, 33],
          [18, 5.5],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" />
        ))}
      </g>
      <path
        d="M14.5 9.5Q18 9.4 22 9.8Q31 11.5 33.8 18.5Q35.6 27 36.2 39.8"
        fill="none"
        stroke="#6d3fb5"
        strokeWidth="4.8"
      />
      <path
        d="M14.5 9.5Q18 9.4 22 9.8Q31 11.5 33.8 18.5Q35.6 27 36.2 39.8"
        fill="none"
        stroke="#ead9ff"
        strokeWidth="3.1"
      />
      <path d="M19 -3Q22 -7 28 -8.5" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.3" />
    </g>
  ),
}

export default towel
