// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const laptop: Accessory = {
  id: 'laptop',
  slot: 'extra',
  art: (
    <g transform="translate(-4 43) rotate(-6 10 8)" strokeLinejoin="round" strokeLinecap="round">
      <rect x="0" y="0" width="20" height="13.4" rx="1.6" fill="#ced4da" stroke="#868e96" strokeWidth="1" />
      <rect x="1.5" y="1.5" width="17" height="10.2" rx="0.8" fill="#1f2a44" />
      <path
        d="M7.6 4.2L5.6 6.6L7.6 9M12.4 4.2L14.4 6.6L12.4 9M10.8 3.8L9.2 9.4"
        fill="none"
        stroke="#38d9a9"
        strokeWidth="1"
      />
      <path d="M-2 13.4H22L20.6 16.4Q10 17.2 -0.6 16.4Z" fill="#adb5bd" stroke="#868e96" strokeWidth="1" />
      <path d="M8 14.2H12" stroke="#868e96" strokeWidth="0.9" />
    </g>
  ),
}

export default laptop
