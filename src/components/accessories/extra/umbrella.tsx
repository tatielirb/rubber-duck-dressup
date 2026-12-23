// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const umbrella: Accessory = {
  id: 'umbrella',
  slot: 'extra',
  behind: true,
  art: (
    <g transform="translate(0 -8) rotate(-12 25 6)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M25 -13V22" stroke="#868e96" strokeWidth="2.4" />
      <rect x="23.6" y="-18" width="2.8" height="5.5" rx="0.8" fill="#adb5bd" stroke="#6c757d" strokeWidth="0.8" />
      <path
        d="M2 6Q25 14 48 6Q42.3 3 36.5 6Q30.7 3 25 6Q19.3 3 13.5 6Q7.7 3 2 6Z"
        fill="#a61e1e"
        stroke="#7d1515"
        strokeWidth="1"
      />
      <path d="M13.5 6Q15 9.6 19 11M25 6V11.6M36.5 6Q35 9.6 31 11" fill="none" stroke="#7d1515" strokeWidth="0.8" />
      <path
        d="M2 6Q4 -12 25 -13Q46 -12 48 6Q42.3 3 36.5 6Q30.7 3 25 6Q19.3 3 13.5 6Q7.7 3 2 6Z"
        fill="#ff4d4d"
        stroke="#c92a2a"
        strokeWidth="1.2"
      />
      <path d="M25 -13Q17 -4 13.5 6M25 -13V6M25 -13Q33 -4 36.5 6" fill="none" stroke="#c92a2a" strokeWidth="0.9" />
      <path d="M25 -13Q11 -11 6 -1" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.3" />
    </g>
  ),
}

export default umbrella
