// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { farEye, lens, nearEye, stroke } from '../shared/lenses'

const nerd: Accessory = {
  id: 'nerd',
  slot: 'face',
  art: (
    <g>
      <g fill="#fff" fillOpacity="0.12" stroke="#1b1530">
        <rect
          x="15.5"
          y="10.5"
          width="14"
          height="11"
          rx="3"
          transform={lens([22.5, 16], nearEye)}
          strokeWidth={stroke(2.6)}
        />
        <rect
          x="15.5"
          y="10.5"
          width="14"
          height="11"
          rx="3"
          transform={lens([22.5, 16], farEye)}
          strokeWidth={stroke(2.6)}
        />
      </g>
      <path d="M19.3 16H21.2" stroke="#1b1530" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 13L44 12" fill="none" stroke="#1b1530" strokeWidth="2.2" strokeLinecap="round" />
      <rect
        x="19"
        y="9.8"
        width="5"
        height="2.6"
        rx="0.8"
        transform="rotate(-24 21.5 11)"
        fill="#f1e4c3"
        stroke="#b8a77a"
        strokeWidth="0.6"
      />
    </g>
  ),
}

export default nerd
