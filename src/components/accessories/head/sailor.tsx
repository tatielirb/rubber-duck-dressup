// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const sailor: Accessory = {
  id: 'sailor',
  slot: 'head',
  art: (
    <g transform="translate(0 -1) rotate(-8 25 8)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M13.4 6.4Q12.6 -5 25 -5.4Q37.4 -5 36.6 6.4Z" fill="#fff" stroke="#8d96a8" strokeWidth="1" />
      <path d="M17 -1.6Q19.6 -3.4 23.4 -3.4" fill="none" stroke="#e9ecef" strokeWidth="1.2" />
      <g fill="none" stroke="#1c6ed5" strokeWidth="0.9">
        <circle cx="25" cy="-3.2" r="1.1" />
        <path d="M25 -2.1V3.4M22.8 -0.4H27.2M21.2 1Q21.8 4.2 25 4Q28.2 4.2 28.8 1M21.2 1L20.2 2.2M28.8 1L29.8 2.2" />
      </g>
      <path d="M7.6 7.6Q25 2.6 42.4 7.6L40.8 13Q25 8.6 9.2 13Z" fill="#fff" stroke="#8d96a8" strokeWidth="1" />
      <path d="M7.9 7.6Q25 2.8 42.1 7.6" fill="none" stroke="#1c6ed5" strokeWidth="1.8" />
      <path d="M9.1 12.9Q25 8.6 40.9 12.9" fill="none" stroke="#1c6ed5" strokeWidth="1.8" />
    </g>
  ),
}

export default sailor
