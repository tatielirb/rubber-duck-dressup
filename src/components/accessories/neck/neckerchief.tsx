// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const neckerchief: Accessory = {
  id: 'neckerchief',
  slot: 'neck',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M38 33.4L45 31.4M38 34.6L45.6 36" fill="none" stroke="#c92a2a" strokeWidth="2" />
      <path
        d="M9.6 33.2Q25 40 40.4 32.2L26.2 53Q25 54.2 23.8 53Z"
        fill="#d62828"
        stroke="#9c1c1c"
        strokeWidth="1.2"
      />
      <path d="M11.2 34.2Q25 41 39 33.4" fill="none" stroke="#f1e4c3" strokeWidth="0.9" strokeDasharray="1.6 1.4" />
      <g fill="#f1e4c3" opacity="0.92" stroke="none">
        <path d="M16 38.6Q18.2 37.4 18.8 39.6Q19 41.6 17.2 41.6Q15.4 41.2 16 38.6Z" />
        <path d="M30.4 39.8Q32.6 38.6 33.2 40.8Q33.4 42.8 31.6 42.8Q29.8 42.4 30.4 39.8Z" />
        <path d="M23 43.6Q25.2 42.4 25.8 44.6Q26 46.6 24.2 46.6Q22.4 46.2 23 43.6Z" />
        <circle cx="21" cy="38.6" r="0.7" />
        <circle cx="27.6" cy="38.2" r="0.7" />
        <circle cx="29" cy="45.4" r="0.7" />
        <circle cx="20" cy="46" r="0.7" />
        <circle cx="25" cy="50" r="0.7" />
      </g>
      <circle cx="38.6" cy="34" r="2" fill="#d62828" stroke="#9c1c1c" strokeWidth="1" />
    </g>
  ),
}

export default neckerchief
