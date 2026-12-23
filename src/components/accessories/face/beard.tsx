// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const beard: Accessory = {
  id: 'beard',
  slot: 'face',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M7.5 31.6Q5.4 43 17 48.4Q30 43.4 28.8 25.6Q25.4 33 17 33.4Q11 33.6 7.5 31.6Z"
        fill="#4a2c1a"
        stroke="#2e1a0f"
        strokeWidth="1"
      />
      <path d="M12 38Q16.6 42 23 37.6M15 44Q18.6 46.4 22.4 43" fill="none" stroke="#6b4226" strokeWidth="0.9" />
    </g>
  ),
}

export default beard
