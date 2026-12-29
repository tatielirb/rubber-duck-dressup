// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const easel: Accessory = {
  id: 'easel',
  slot: 'extra',
  behind: true,
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M47 30L39 65M58 30L64 65" fill="none" stroke="#a8662a" strokeWidth="2" />
      <path d="M52.5 30L53 62" fill="none" stroke="#8a4b10" strokeWidth="1.4" />
      <rect x="40" y="32" width="22" height="2.6" rx="0.8" fill="#c9803a" stroke="#8a4b10" strokeWidth="0.8" />
      <g transform="rotate(3 51 17)">
        <rect x="40" y="4" width="22" height="27" rx="1" fill="#fff" stroke="#868e96" strokeWidth="1" />
        <rect x="41.2" y="5.2" width="19.6" height="22" fill="#a5d8ff" />
        <rect x="41.2" y="25.8" width="19.6" height="1.4" fill="#8ce99a" />
        <g data-rubber-duck transform="translate(51 15.8) scale(0.32) translate(-33.5 -32.5)" strokeLinejoin="round">
          <g style={{ fill: 'var(--duck-body, #ffd60a)', stroke: 'var(--duck-edge, #d99a00)' }} strokeWidth="3.4">
            <path d="M13 33C8 38 6 46 11 52C16 59 26 60 35 60C51 60 61 51 61 39C61 34 59 32 56 34C52 38 45 38 39 34Z" />
            <circle cx="25" cy="21" r="16" />
          </g>
          <path d="M14 36C20 38 32 37 37 33L40 35L35 41H17Z" style={{ fill: 'var(--duck-body, #ffd60a)' }} />
          <path
            d="M3 27C4 22.5 12 22 19 25C23 27 22.5 30.5 19 31.5C13 33 5 32 3 27Z"
            fill="#ff8a00"
            stroke="#c95f00"
            strokeWidth="2.6"
          />
          <circle
            cx="27"
            cy="17"
            r="3.4"
            fill="#1b1530"
            style={{ stroke: 'var(--duck-eye-ring, transparent)' }}
            strokeWidth="1.4"
          />
          <circle
            cx="14.5"
            cy="16.5"
            r="3.4"
            fill="#1b1530"
            style={{ stroke: 'var(--duck-eye-ring, transparent)' }}
            strokeWidth="1.4"
          />
          <path
            d="M32 9C35 11 37 14 37 17"
            fill="none"
            style={{ stroke: 'var(--duck-shine, #fff3a0)' }}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
        <rect x="45" y="2" width="12" height="2.4" rx="0.8" fill="#8a4b10" />
      </g>
    </g>
  ),
}

export default easel
