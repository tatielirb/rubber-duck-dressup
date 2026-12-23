// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const crown: Accessory = {
  id: 'crown',
  slot: 'head',
  art: (
    <g transform="rotate(-8 25 8)">
      <path
        d="M15 9L15 -1L20.5 4L25 -3L29.5 4L35 -1L35 9Z"
        fill="#ffc400"
        stroke="#b07900"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="5" r="1.6" fill="#e03131" />
      <circle cx="19" cy="6.5" r="1.1" fill="#4dabf7" />
      <circle cx="31" cy="6.5" r="1.1" fill="#4dabf7" />
    </g>
  ),
}

export default crown
