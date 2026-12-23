// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const gamepad: Accessory = {
  id: 'gamepad',
  slot: 'extra',
  art: (
    <g transform="translate(-3 43) rotate(-8 9 6)" strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M4 1.5H16C19 1.5 20.5 4 20.5 7.5C20.5 10.5 19.5 12 17.8 12C16.3 12 15.6 10.8 14.8 9.2H5.2C4.4 10.8 3.7 12 2.2 12C0.5 12 -0.5 10.5 -0.5 7.5C-0.5 4 1 1.5 4 1.5Z"
        fill="#495057"
        stroke="#212529"
        strokeWidth="1"
      />
      <path d="M3.7 3.6H5.3V5.4H7.1V7H5.3V8.8H3.7V7H1.9V5.4H3.7Z" fill="#f1f3f5" stroke="#212529" strokeWidth="0.4" />
      <circle cx="15.5" cy="4.4" r="1" fill="#ff6b6b" />
      <circle cx="17.6" cy="6.3" r="1" fill="#4dabf7" />
      <circle cx="15.5" cy="8.2" r="1" fill="#69db7c" />
      <circle cx="13.4" cy="6.3" r="1" fill="#ffd43b" />
      <circle cx="8" cy="8.3" r="1.5" fill="#212529" stroke="#adb5bd" strokeWidth="0.6" />
      <circle cx="12" cy="8.3" r="1.5" fill="#212529" stroke="#adb5bd" strokeWidth="0.6" />
      <circle cx="10" cy="4.2" r="0.6" fill="#ced4da" />
    </g>
  ),
}

export default gamepad
