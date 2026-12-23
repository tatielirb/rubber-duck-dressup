// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const camera: Accessory = {
  id: 'camera',
  slot: 'extra',
  art: (
    <g transform="translate(-3 43) rotate(-8 9 6)" strokeLinejoin="round" strokeLinecap="round">
      <rect x="5" y="-1.4" width="6" height="3" rx="1" fill="#868e96" stroke="#495057" strokeWidth="0.8" />
      <rect x="0" y="1" width="19" height="12.5" rx="2.2" fill="#343a40" stroke="#212529" strokeWidth="1" />
      <rect x="0.5" y="1.5" width="18" height="4" rx="1.6" fill="#ced4da" stroke="#868e96" strokeWidth="0.8" />
      <circle cx="9.5" cy="9" r="4.2" fill="#495057" stroke="#212529" strokeWidth="0.9" />
      <circle cx="9.5" cy="9" r="2.5" fill="#4dabf7" stroke="#1c4e9a" strokeWidth="0.7" />
      <path d="M8.3 8Q9 7.2 10 7.4" fill="none" stroke="#fff" strokeWidth="0.8" />
      <rect x="14.2" y="2.6" width="3" height="1.6" rx="0.6" fill="#ffd43b" stroke="#d99a00" strokeWidth="0.5" />
    </g>
  ),
}

export default camera
