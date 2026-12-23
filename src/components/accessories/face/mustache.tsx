// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const mustache: Accessory = {
  id: 'mustache',
  slot: 'face',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M2.4 23.6Q3 28.4 8 28.2Q10.6 28 11.8 26.2Q13 28 15.6 28.2Q20.6 28.4 21.2 23.6Q18.4 26 14.6 25Q12.6 24.4 11.8 23.6Q11 24.4 9 25Q5.2 26 2.4 23.6Z"
        fill="#6b4226"
        stroke="#3b2312"
        strokeWidth="0.9"
      />
      <path
        d="M6 26.4Q8.4 26.6 10 25.6M17.6 26.4Q15.2 26.6 13.6 25.6"
        fill="none"
        stroke="#9c6b3f"
        strokeWidth="0.6"
      />
    </g>
  ),
}

export default mustache
