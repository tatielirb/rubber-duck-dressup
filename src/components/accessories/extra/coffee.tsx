// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const coffee: Accessory = {
  id: 'coffee',
  slot: 'extra',
  art: (
    <g transform="translate(1 38) rotate(-10 7 12)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 -3Q2.5 -6 4.5 -8M8 -3Q6.5 -6 8.5 -8" fill="none" stroke="#ced4da" strokeWidth="1.1" />
      <path d="M1.2 3.5H12.8L11.2 20H2.8Z" fill="#fff" stroke="#adb5bd" strokeWidth="1" />
      <path d="M1.8 8.5H12.2L11.6 15H2.4Z" fill="#c68642" stroke="#8d5524" strokeWidth="0.9" />
      <rect x="0.4" y="1" width="13.2" height="3" rx="1.2" fill="#343a40" stroke="#212529" strokeWidth="0.9" />
      <rect x="3" y="-0.7" width="8" height="2" rx="1" fill="#495057" stroke="#212529" strokeWidth="0.7" />
    </g>
  ),
}

export default coffee
