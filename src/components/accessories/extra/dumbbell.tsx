// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const dumbbell: Accessory = {
  id: 'dumbbell',
  slot: 'extra',
  art: (
    <g transform="rotate(-28 11 50)" fill="#495057" stroke="#212529" strokeWidth="0.8" strokeLinejoin="round">
      <rect x="2" y="48.8" width="18" height="2.4" fill="#adb5bd" />
      <rect x="2" y="44.5" width="3.6" height="11" rx="1.2" />
      <rect x="5.8" y="46" width="2.4" height="8" rx="1" />
      <rect x="13.8" y="46" width="2.4" height="8" rx="1" />
      <rect x="16.4" y="44.5" width="3.6" height="11" rx="1.2" />
      <path
        d="M3.4 46.2V51M17.8 46.2V51"
        stroke="#fff"
        strokeOpacity="0.35"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </g>
  ),
}

export default dumbbell
