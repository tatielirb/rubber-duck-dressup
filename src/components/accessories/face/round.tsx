// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const round: Accessory = {
  id: 'round',
  slot: 'face',
  art: (
    <g fill="#fff" fillOpacity="0.08" stroke="#1b1530" strokeWidth="1.7" strokeLinecap="round">
      <circle cx="27" cy="17" r="5.4" />
      <circle cx="14.5" cy="16.7" r="5.4" />
      <path d="M19.7 16.3Q21.2 15.4 21.8 16.3" fill="none" />
      <path d="M32.2 15.5L44 13.5" fill="none" />
    </g>
  ),
}

export default round
