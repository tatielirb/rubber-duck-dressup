// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const devil: Accessory = {
  id: 'devil',
  slot: 'head',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M12.4 10Q9.8 1.4 14.4 -4Q15.4 2.8 20.4 5.8Z" fill="#2a2433" stroke="#17121f" strokeWidth="1" />
      <path d="M30.4 5.2Q29.4 -1.4 33.6 -6Q36.8 0 37.8 9.6Z" fill="#2a2433" stroke="#17121f" strokeWidth="1" />
      <path
        d="M12.8 6.6Q12.2 2 14 -1.4M31.4 2.4Q31.8 -1.2 33.2 -3.4"
        fill="none"
        stroke="#6e6685"
        strokeWidth="0.9"
      />
    </g>
  ),
}

export default devil
