// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const eyepatch: Accessory = {
  id: 'eyepatch',
  slot: 'face',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M23 14.4Q17 9 10.4 9.2M31 14.4Q36 11 41 12" fill="none" stroke="#495057" strokeWidth="1.5" />
      <ellipse cx="27" cy="17.3" rx="5" ry="4.5" fill="#2b2548" stroke="#8a83b5" strokeWidth="1" />
      <path d="M23.6 15.8Q26 14 28.8 14.4" fill="none" stroke="#8a83b5" strokeWidth="0.8" />
    </g>
  ),
}

export default eyepatch
