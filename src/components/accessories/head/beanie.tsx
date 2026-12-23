// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const beanie: Accessory = {
  id: 'beanie',
  slot: 'head',
  art: (
    <g>
      <circle cx="25" cy="-4" r="4.2" fill="#fff" stroke="#ced4da" strokeWidth="1" />
      <path
        d="M10 10Q10 -2 25 -2Q40 -2 40 10Z"
        fill="#20c997"
        stroke="#0ca678"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M17 -0.5V8M25 -2V8M33 -0.5V8" stroke="#0ca678" strokeWidth="0.9" opacity="0.7" />
      <rect x="8.5" y="6" width="33" height="6.5" rx="3" fill="#12b886" stroke="#087f5b" strokeWidth="1.2" />
      <path d="M13 7.5V11M18 7.5V11M23 7.5V11M28 7.5V11M33 7.5V11M38 7.5V11" stroke="#087f5b" strokeWidth="0.8" />
    </g>
  ),
}

export default beanie
