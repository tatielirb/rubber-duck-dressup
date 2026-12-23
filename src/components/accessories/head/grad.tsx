// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { dark } from '../shared/lenses'

const grad: Accessory = {
  id: 'grad',
  slot: 'head',
  art: (
    <g transform="rotate(-6 25 8)">
      <path d="M15 6V11Q25 15 35 11V6Z" {...dark} />
      <path d="M25 -5L44 2L25 9L6 2Z" {...dark} />
      <path d="M25 2L40 4.5V12" fill="none" stroke="#ffc400" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="40" cy="13" r="1.8" fill="#ffc400" />
      <circle cx="25" cy="2" r="1.2" fill="#ffc400" />
    </g>
  ),
}

export default grad
