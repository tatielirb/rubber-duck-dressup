// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const wizard: Accessory = {
  id: 'wizard',
  slot: 'head',
  art: (
    <g transform="rotate(-6 25 8)">
      <path
        d="M13 9Q22 -4 25 -14Q29 -20 34 -18Q28 -10 37 9Q25 12 13 9Z"
        fill="#5b3fd0"
        stroke="#3b1d82"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <ellipse cx="25" cy="9" rx="17" ry="3.6" fill="#4a30b0" stroke="#3b1d82" strokeWidth="1.2" />
      <path d="M24 -2l1 2.2 2.3.3-1.7 1.6.5 2.3-2.1-1.2-2.1 1.2.5-2.3-1.7-1.6 2.3-.3Z" fill="#ffd60a" />
      <circle cx="31" cy="3" r="1" fill="#ffd60a" />
      <circle cx="20" cy="6" r="0.9" fill="#ffd60a" />
    </g>
  ),
}

export default wizard
