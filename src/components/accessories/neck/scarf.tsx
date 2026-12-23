// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const scarf: Accessory = {
  id: 'scarf',
  slot: 'neck',
  art: (
    <g>
      <path d="M17 43L13 56L21 57L25 45Z" fill="#e03131" stroke="#a61e1e" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M14.5 51L22 52.5" stroke="#fff" strokeWidth="1.4" />
      <path
        d="M11.5 34.5Q25 47 39.5 33.5L40.5 40Q25 53 10.5 41Z"
        fill="#e03131"
        stroke="#a61e1e"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M17 41L18.5 47M24 42.5L25 49M31 41L31.5 46.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  ),
}

export default scarf
