// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const knife: Accessory = {
  id: 'knife',
  slot: 'extra',
  art: (
    <g transform="translate(8 -6) rotate(-80 12.5 54.5) translate(25 0) scale(-1 1)" strokeLinejoin="round">
      <path d="M9 34Q16 36 16 50H9Z" fill="#e9ecef" stroke="#868e96" strokeWidth="1" />
      <path d="M11 38Q13.6 40 13.6 48" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
      <rect x="9" y="50" width="7" height="9" rx="2" fill="#8d5524" stroke="#5c3a17" strokeWidth="1" />
      <circle cx="12.5" cy="53" r="0.8" fill="#d9a066" />
      <circle cx="12.5" cy="56.5" r="0.8" fill="#d9a066" />
    </g>
  ),
}

export default knife
