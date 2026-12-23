// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const cap: Accessory = {
  id: 'cap',
  slot: 'head',
  art: (
    <g>
      <path
        d="M10.5 13Q11 -2 25 -2Q39 -2 39.5 13Q25 9 10.5 13Z"
        fill="#2f6fd6"
        stroke="#1b4a9e"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M25 -2Q20 5 21 11M25 -2Q30 5 29 11" fill="none" stroke="#1b4a9e" strokeWidth="0.9" />
      <circle cx="25" cy="-2" r="1.6" fill="#1b4a9e" />
      <path
        d="M11 12.5Q3 10.5 -1 14Q4 17.5 11 15Z"
        fill="#1b4a9e"
        stroke="#12306b"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </g>
  ),
}

export default cap
