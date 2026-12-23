// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const lipstick: Accessory = {
  id: 'lipstick',
  slot: 'face',
  art: (
    <g>
      <ellipse cx="29" cy="25" rx="3.6" ry="2.3" fill="#ff6b9a" opacity="0.55" />
      <path d="M4.5 28.5C9 31 15 31 19.5 28.5" fill="none" stroke="#e11d48" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
}

export default lipstick
