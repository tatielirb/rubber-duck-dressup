// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const body = '#ff7a1a'
const light = '#ff9a42'
const edge = '#a63f00'
const navy = '#1e3a8a'

const backpack: Accessory = {
  id: 'backpack',
  slot: 'extra',
  art: (
    <g transform="translate(41.5 34.5)" strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M17.5 2.5Q23.5 3.5 23.5 11Q23.5 18 21.5 24L19.5 23.4Q21 17.5 21 11.5Q21 6.5 17 5Z"
        fill={navy}
        stroke="#14275f"
        strokeWidth="0.8"
      />
      <path d="M7 0.8Q8 -3.6 11.2 -3.6Q14.4 -3.6 15.4 0.8" fill="none" stroke={navy} strokeWidth="1.8" />
      <path
        d="M3 5.5Q3 0.5 9 0.5H13Q19 0.5 19 5.5L20 22.5Q20 26.5 15 26.5H6Q1 26.5 1 22.5Z"
        fill={body}
        stroke={edge}
        strokeWidth="1.2"
      />
      <path d="M5 3.4Q9 1.6 14 2.2" fill="none" stroke="#ffc58a" strokeWidth="1" />
      <path d="M14.3 3.4Q16.8 4.4 16.8 12.5V21.5" fill="none" stroke="#fff3e0" strokeWidth="0.9" />
      <path
        d="M3.3 8.6Q3.3 7 4.9 7H11.4Q13.2 7 13.2 8.8V16.2Q13.2 17.8 11.6 17.8H4.9Q3.3 17.8 3.3 16.2Z"
        fill={light}
        stroke={edge}
        strokeWidth="0.9"
      />
      <path d="M4 9.2Q8 8.2 12.4 9" fill="none" stroke="#ffd2a3" strokeWidth="0.8" />
      <path d="M8.2 8.2L9.6 9.6L8.2 11L6.8 9.6Z" fill="#fff" stroke="#e0e0e0" strokeWidth="0.4" />
      <path d="M13.2 11.5V15" stroke={edge} strokeWidth="0.8" />
      <rect x="12.4" y="14.6" width="1.6" height="2.4" rx="0.4" fill="#fff" stroke="#adb5bd" strokeWidth="0.4" />
      <rect x="2.6" y="19.4" width="10.4" height="5.6" rx="1.8" fill={light} stroke={edge} strokeWidth="0.9" />
      <path d="M3.8 21.4H11.8" stroke={edge} strokeWidth="0.8" />
      <rect x="10.2" y="20.6" width="1.6" height="2.4" rx="0.4" fill="#fff" stroke="#adb5bd" strokeWidth="0.4" />
      <rect x="14.2" y="15.2" width="4.4" height="8.2" rx="1.4" fill={light} stroke={edge} strokeWidth="0.9" />
      <path d="M14.2 17H18.6" stroke="#fff3e0" strokeWidth="0.9" />
    </g>
  ),
}

export default backpack
