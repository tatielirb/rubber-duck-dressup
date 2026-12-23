// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const skate: Accessory = {
  id: 'skate',
  slot: 'extra',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M15.6 61.8H20.4V63.4H15.6ZM42.6 61.8H47.4V63.4H42.6Z"
        fill="#868e96"
        stroke="#495057"
        strokeWidth="0.8"
      />
      <path
        d="M3.8 57.4Q4.4 59.8 7.6 60.4H54.4Q57.6 59.8 58.2 57.4Q59.6 61.6 55.4 62.6H6.6Q2.4 61.6 3.8 57.4Z"
        fill="#20c997"
        stroke="#0b7a5c"
        strokeWidth="1.1"
      />
      <path d="M9 60.8H53" stroke="#fff" strokeOpacity="0.55" strokeWidth="0.9" />
      <g fill="#fff" stroke="#868e96" strokeWidth="1">
        <circle cx="18" cy="64.4" r="2.2" />
        <circle cx="45" cy="64.4" r="2.2" />
      </g>
      <g fill="#ff6b6b">
        <circle cx="18" cy="64.4" r="0.8" />
        <circle cx="45" cy="64.4" r="0.8" />
      </g>
    </g>
  ),
}

export default skate
