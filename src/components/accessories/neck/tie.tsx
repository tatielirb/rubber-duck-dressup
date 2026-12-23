// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const tie: Accessory = {
  id: 'tie',
  slot: 'neck',
  art: (
    <g>
      <path
        d="M20 35.5H25L26 39L27.5 51L22.5 55L17.5 51L19 39Z"
        fill="#e03131"
        stroke="#a61e1e"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 44L26 46M19 49L27 51"
        stroke="#fff"
        strokeOpacity="0.8"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </g>
  ),
}

export default tie
