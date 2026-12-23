// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { farEye, lens, nearEye } from '../shared/lenses'

const shade = 'M14 14Q22 12.2 30 14Q31 22.5 22 22.5Q13 22.5 14 14Z'

const sunglasses: Accessory = {
  id: 'sunglasses',
  slot: 'face',
  art: (
    <g fill="#1b1530" stroke="#000" strokeLinejoin="round">
      <path d={shade} transform={lens([22, 18], nearEye, false, 0.66)} strokeWidth={1.2 / 0.66} />
      <path d={shade} transform={lens([22, 18], farEye, false, 0.66)} strokeWidth={1.2 / 0.66} />
      <path d="M19.8 15.4Q21.2 14.4 22.4 15.4" fill="none" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M31.8 14.6L44 13" fill="none" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M23.5 15.6L27 15M23.5 17.6L25.5 17.1M11 15.6L14 15.1"
        stroke="#fff"
        strokeOpacity="0.75"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  ),
}

export default sunglasses
