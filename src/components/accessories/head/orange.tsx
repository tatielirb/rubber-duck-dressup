// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const orange: Accessory = {
  id: 'orange',
  slot: 'head',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx="25" cy="0.5" r="8" fill="#ff9f1c" stroke="#e8590c" strokeWidth="1.2" />
      <path d="M19.4 -3.4Q21 -5.6 23.4 -6" fill="none" stroke="#ffd8a8" strokeWidth="1.4" />
      <g fill="#e8590c" opacity="0.55">
        <circle cx="28.5" cy="-2" r="0.55" />
        <circle cx="30.6" cy="2.4" r="0.55" />
        <circle cx="26" cy="4.6" r="0.55" />
        <circle cx="21.4" cy="3" r="0.55" />
      </g>
      <path d="M25 -7.5V-9.4" stroke="#6b4a1f" strokeWidth="1.2" />
      <path d="M25.6 -8.4Q30 -13 34 -9.4Q30 -6 25.6 -8.4Z" fill="#51cf66" stroke="#2b8a3e" strokeWidth="1" />
    </g>
  ),
}

export default orange
