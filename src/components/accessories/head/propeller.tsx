// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const propeller: Accessory = {
  id: 'propeller',
  slot: 'head',
  art: (
    <g>
      <path
        d="M11.5 13Q13 -1 25 -1Q37 -1 38.5 13Q25 10 11.5 13Z"
        fill="#e03131"
        stroke="#a61e1e"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M25 -1V13M18 1Q16 7 17 11.5M32 1Q34 7 33 11.5" fill="none" stroke="#ffd60a" strokeWidth="1.4" />
      <path d="M25 -1V-6" stroke="#6b4200" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse
        cx="25"
        cy="-6.5"
        rx="9"
        ry="1.8"
        fill="#4dabf7"
        stroke="#1b4a9e"
        strokeWidth="0.9"
        transform="rotate(-8 25 -6.5)"
      />
      <circle cx="25" cy="-6.5" r="1.4" fill="#ffd60a" stroke="#6b4200" strokeWidth="0.8" />
    </g>
  ),
}

export default propeller
