// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { farEye, lens, nearEye, stroke } from '../shared/lenses'

const catEye = 'M15 18Q16 11.5 22 12Q29 12.5 32 9.5Q32.5 18 28 20.5Q22 23 15 18Z'

const cateye: Accessory = {
  id: 'cateye',
  slot: 'face',
  art: (
    <g fill="#fff" fillOpacity="0.08" stroke="#c2255c" strokeLinejoin="round">
      <path d={catEye} transform={lens([23.5, 16.2], nearEye)} strokeWidth={stroke(1.8)} />
      <path d={catEye} transform={lens([23.5, 16.2], farEye, true)} strokeWidth={stroke(1.8)} />
      <path d="M34 11L44 13.5" fill="none" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  ),
}

export default cateye
