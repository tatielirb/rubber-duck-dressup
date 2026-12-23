// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { dark } from '../shared/lenses'

const tophat: Accessory = {
  id: 'tophat',
  slot: 'head',
  art: (
    <g transform="rotate(-6 25 7)">
      <path d="M16.5 7L17.5 -10H32.5L33.5 7Z" {...dark} />
      <path d="M17 -1.5H33V3H17Z" fill="#e03131" />
      <ellipse cx="25" cy="7" rx="14" ry="3" {...dark} />
    </g>
  ),
}

export default tophat
