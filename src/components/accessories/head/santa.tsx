// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const santa: Accessory = {
  id: 'santa',
  slot: 'head',
  art: (
    <g transform="rotate(-6 25 8)" strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M12.5 8.5Q12 -5 24 -8Q35 -9.5 44 -1.5Q38.5 -3 35.5 2.6L37.5 8.5Q25 5.4 12.5 8.5Z"
        fill="#e5383b"
        stroke="#a4161a"
        strokeWidth="1.1"
      />
      <path d="M17 1Q19 -4 25 -5.6" fill="none" stroke="#ff8a8c" strokeWidth="1.3" />
      <circle cx="44.6" cy="-1.2" r="3.2" fill="#fff" stroke="#ced4da" strokeWidth="0.9" />
      <path
        d="M9.6 8.4Q25 3.8 40.4 8.4Q41.6 12 38.6 12.2Q25 8.6 11.4 12.2Q8.4 12 9.6 8.4Z"
        fill="#fff"
        stroke="#ced4da"
        strokeWidth="1"
      />
    </g>
  ),
}

export default santa
