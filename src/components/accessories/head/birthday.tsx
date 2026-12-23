// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const birthday: Accessory = {
  id: 'birthday',
  slot: 'head',
  art: (
    <g transform="rotate(-14 25 9)">
      <path d="M25 -13L35 9Q25 12 15 9Z" fill="#ff4d8d" stroke="#c2255c" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M20.5 -1.5L30.5 3M17.5 5L33 6.5" fill="none" stroke="#ffd60a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="25" cy="-13" r="3.2" fill="#ffd60a" stroke="#d99a00" strokeWidth="1" />
    </g>
  ),
}

export default birthday
