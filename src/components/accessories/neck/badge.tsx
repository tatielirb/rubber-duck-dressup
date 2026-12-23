// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const badge: Accessory = {
  id: 'badge',
  slot: 'neck',
  art: (
    <g>
      <path d="M13 34.5L20 46M32 35L21 46" fill="none" stroke="#12b886" strokeWidth="2" strokeLinecap="round" />
      <rect x="14.5" y="46" width="11" height="13" rx="1.6" fill="#fff" stroke="#868e96" strokeWidth="1" />
      <circle cx="20" cy="50.5" r="2" fill="#4dabf7" />
      <path d="M17 55H23M18 57H22" stroke="#868e96" strokeWidth="1" strokeLinecap="round" />
    </g>
  ),
}

export default badge
