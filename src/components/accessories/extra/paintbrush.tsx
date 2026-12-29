// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const paintbrush: Accessory = {
  id: 'paintbrush',
  slot: 'extra',
  art: (
    <g
      transform="translate(22 51) rotate(110) scale(1.7 1) translate(-3 0)"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M1.2 0.6Q3 -0.8 4.8 0.6L4.1 16H1.9Z" fill="#d9822b" stroke="#8a4b10" strokeWidth="0.9" />
      <rect x="1" y="15.6" width="4" height="5.2" rx="0.6" fill="#ced4da" stroke="#868e96" strokeWidth="0.8" />
      <path d="M1.4 20.4H4.6Q5.3 25.5 3 29.5Q0.7 25.5 1.4 20.4Z" fill="#e64980" stroke="#a61e4d" strokeWidth="0.8" />
    </g>
  ),
}

export default paintbrush
