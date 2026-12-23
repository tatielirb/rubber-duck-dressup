// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const angel: Accessory = {
  id: 'angel',
  slot: 'head',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="25" cy="-2" rx="11.4" ry="3.6" fill="none" stroke="#e8a500" strokeWidth="3.4" />
      <ellipse cx="25" cy="-2" rx="11.4" ry="3.6" fill="none" stroke="#ffd43b" strokeWidth="2" />
      <path d="M17 -3.8Q20 -5.4 24 -5.6" fill="none" stroke="#fff3bf" strokeWidth="0.9" />
    </g>
  ),
}

export default angel
