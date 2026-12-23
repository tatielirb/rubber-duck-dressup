// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const bow: Accessory = {
  id: 'bow',
  slot: 'head',
  art: (
    <g transform="rotate(10 33 9)">
      <path d="M33 9L22 2L22 16Z" fill="#ff4d8d" stroke="#c2255c" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M33 9L44 2L44 16Z" fill="#ff4d8d" stroke="#c2255c" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="26" cy="9" r="1" fill="#fff" />
      <circle cx="40" cy="9" r="1" fill="#fff" />
      <circle cx="33" cy="9" r="3" fill="#ff80ab" stroke="#c2255c" strokeWidth="1.2" />
    </g>
  ),
}

export default bow
