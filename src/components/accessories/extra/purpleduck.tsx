// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const purpleduck: Accessory = {
  id: 'purpleduck',
  slot: 'extra',
  art: (
    <g transform="translate(-6 41) scale(0.36)" strokeLinejoin="round">
      <g fill="#a78bfa" stroke="#7c5ce0" strokeWidth="2.6">
        <path d="M13 33C8 38 6 46 11 52C16 59 26 60 35 60C51 60 61 51 61 39C61 34 59 32 56 34C52 38 45 38 39 34Z" />
        <circle cx="25" cy="21" r="16" />
      </g>
      <path d="M14 36C20 38 32 37 37 33L40 35L35 41H17Z" fill="#a78bfa" />
      <path
        d="M13 22C8 23 3 22 2 24C1 29 7 33 12 32C16 31 18 28 17 25C16 23 15 22 13 22Z"
        fill="#FF8A00"
        stroke="#C95F00"
        strokeWidth="2.2"
      />
      <circle cx="22" cy="17" r="3.4" fill="#1B1530" />
      <circle cx="21" cy="15.8" r="1.2" fill="#fff" />
      <path d="M31 10C34 12 36 15 36 18" fill="none" stroke="#ede9fe" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  ),
}

export default purpleduck
