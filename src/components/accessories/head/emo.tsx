// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const emo: Accessory = {
  id: 'emo',
  slot: 'head',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M5.5 25C3 17 8 3 25 2.5C36 3 43 10 41.5 21C41.2 23 40.6 24.5 39.5 25.5Q36 22 35.5 14L32.5 9.5C27 9 20 11.5 16.5 18.5C14.5 22 10 24 5.5 25Z"
        fill="#1f1b2e"
        stroke="#0b0a12"
        strokeWidth="1"
      />
      <path d="M29 7.8Q21 10 15.5 17.5" fill="none" stroke="#e64980" strokeWidth="1.9" />
      <g fill="none" stroke="#5b5480" strokeWidth="0.9">
        <path d="M31 5Q20 5.5 11 14" />
        <path d="M24 4Q14 5.5 8 12.5" />
        <path d="M38 7Q40.5 12 38.5 18" />
      </g>
    </g>
  ),
}

export default emo
