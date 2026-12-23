// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const headphone: Accessory = {
  id: 'headphone',
  slot: 'face',
  art: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <mask id="duck-behind-head" maskUnits="userSpaceOnUse" x="-10" y="-20" width="90" height="100">
          <rect x="-10" y="-20" width="90" height="100" fill="#fff" />
          <circle cx="25" cy="21" r="16.8" fill="#000" />
        </mask>
      </defs>
      <path d="M8.5 10C6 -3 41 -5 38.5 15" fill="none" stroke="#212529" strokeWidth="4.4" />
      <path d="M8.5 10C6 -3 41 -5 38.5 15" fill="none" stroke="#5c6670" strokeWidth="2.8" />
      <path d="M13 2.2C20 -1 31 -1 36 3" fill="none" stroke="#ced4da" strokeWidth="0.9" opacity="0.7" />
      <g mask="url(#duck-behind-head)">
        <ellipse cx="8.4" cy="14" rx="4" ry="5.6" fill="#343a40" stroke="#212529" strokeWidth="1.1" />
        <ellipse cx="9.6" cy="14" rx="2.2" ry="3.8" fill="#5c6670" />
      </g>
      <rect x="35.6" y="12.5" width="5.8" height="6" rx="2" fill="#495057" stroke="#212529" strokeWidth="1" />
      <g transform="rotate(8 38.5 23)">
        <ellipse cx="38.5" cy="23" rx="6.2" ry="8" fill="#343a40" stroke="#212529" strokeWidth="1.2" />
        <ellipse cx="38.5" cy="23" rx="4.4" ry="6.2" fill="#5c6670" stroke="#212529" strokeWidth="0.8" />
        <ellipse cx="38.5" cy="23" rx="3" ry="4.6" fill="#12b886" stroke="#0ca678" strokeWidth="0.8" />
        <path d="M34.6 18Q35.6 15.8 38 15.4" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1" />
        <path d="M37 21.5Q38.4 20.5 39.6 21.6" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="1" />
      </g>
    </g>
  ),
}

export default headphone
