// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const bunny: Accessory = {
  id: 'bunny',
  slot: 'head',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(-14 17 8)">
        <ellipse cx="17" cy="-3" rx="4.4" ry="11.5" fill="#fff" stroke="#adb5bd" strokeWidth="1.1" />
        <ellipse cx="17" cy="-2" rx="2.2" ry="8" fill="#ffb3cc" />
      </g>
      <g transform="rotate(14 33 8)">
        <ellipse cx="33" cy="-3" rx="4.4" ry="11.5" fill="#fff" stroke="#adb5bd" strokeWidth="1.1" />
        <ellipse cx="33" cy="-2" rx="2.2" ry="8" fill="#ffb3cc" />
      </g>
      <path d="M12.5 10Q25 3.5 37.5 10" fill="none" stroke="#ff80ab" strokeWidth="2.6" />
    </g>
  ),
}

export default bunny
