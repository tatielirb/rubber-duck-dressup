// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const bowtie: Accessory = {
  id: 'bowtie',
  slot: 'neck',
  art: (
    <g transform="translate(-3 -1)">
      <path d="M24 39L14 33.5V44.5Z" fill="#1f3a9e" stroke="#0e1d55" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M24 39L34 33.5V44.5Z" fill="#1f3a9e" stroke="#0e1d55" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="21.5" y="36" width="5" height="6" rx="1.5" fill="#4c6ef5" stroke="#0e1d55" strokeWidth="1.2" />
    </g>
  ),
}

export default bowtie
