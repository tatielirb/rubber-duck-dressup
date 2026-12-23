// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const pirate: Accessory = {
  id: 'pirate',
  slot: 'head',
  art: (
    <g transform="translate(0 1) rotate(-5 25 8)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M10 5Q25 9.4 40 5L39.2 10.4Q25 15 10.8 10.4Z" fill="#d62828" stroke="#a51d1d" strokeWidth="1" />
      <path
        d="M3 9.4Q1.6 0 10 -4.6Q18 -1.4 25 -1.4Q32 -1.4 40 -4.6Q48.4 0 47 9.4Q36 4.8 25 5.8Q14 4.8 3 9.4Z"
        fill="#4a2c1a"
        stroke="#c8a46a"
        strokeWidth="1.2"
      />
      <path
        d="M12.4 5.4Q10.2 -9.6 25 -10.2Q39.8 -9.6 37.6 5.4Q25 3.4 12.4 5.4Z"
        fill="#5a3721"
        stroke="#c8a46a"
        strokeWidth="1.2"
      />
      <path d="M14 3.4Q25 1.6 36 3.4" fill="none" stroke="#2e1a0f" strokeWidth="0.9" />
      <path d="M20 2L30 -6M30 2L20 -6" stroke="#f1e4c3" strokeWidth="1.5" />
      <circle cx="25" cy="-4.6" r="3.8" fill="#f1e4c3" stroke="#c8a46a" strokeWidth="0.6" />
      <rect x="22.8" y="-2.2" width="4.4" height="2.4" rx="0.8" fill="#f1e4c3" />
      <circle cx="23.4" cy="-5" r="1" fill="#2e1a0f" />
      <circle cx="26.6" cy="-5" r="1" fill="#2e1a0f" />
      <path d="M25 -3.6L24.5 -2.4H25.5Z" fill="#2e1a0f" stroke="none" />
    </g>
  ),
}

export default pirate
