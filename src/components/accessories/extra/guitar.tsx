// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const guitar: Accessory = {
  id: 'guitar',
  slot: 'extra',
  art: (
    <g transform="translate(13 29) rotate(30) scale(0.95)" strokeLinejoin="round" strokeLinecap="round">
      <rect x="-12.5" y="5" width="6.8" height="6" rx="1.4" fill="#1f140a" stroke="#0b0705" strokeWidth="0.6" />
      <rect x="-11.4" y="6.6" width="4.6" height="0.9" rx="0.45" fill="#6b5a3a" />
      <rect x="-11.4" y="8.5" width="4.6" height="0.9" rx="0.45" fill="#6b5a3a" />
      <g fill="#f1e3b5" stroke="#8d7b4a" strokeWidth="0.3">
        <circle cx="-11" cy="4.2" r="0.8" />
        <circle cx="-9.1" cy="4.2" r="0.8" />
        <circle cx="-7.2" cy="4.2" r="0.8" />
        <circle cx="-11" cy="11.8" r="0.8" />
        <circle cx="-9.1" cy="11.8" r="0.8" />
        <circle cx="-7.2" cy="11.8" r="0.8" />
      </g>
      <path
        d="M13 3.6C15 2.9 17.4 2.9 19 3.7C21 4.7 22 4.6 23.8 4.4C26 4 27.2 0.7 30.6 0.8C34 1 35.4 4.6 35.4 8C35.4 11.4 34 15 30.6 15.2C27.2 15.3 26 12 23.8 11.6C22 11.4 21 11.3 19 12.3C17.4 13.1 15 13.1 13 12.4Z"
        fill="#e0a96d"
        stroke="#8d5524"
        strokeWidth="1"
      />
      <path
        d="M13 3.6C15 2.9 17.4 2.9 19 3.7C21 4.7 22 4.6 23.8 4.4C26 4 27.2 0.7 30.6 0.8C34 1 35.4 4.6 35.4 8C35.4 11.4 34 15 30.6 15.2C27.2 15.3 26 12 23.8 11.6C22 11.4 21 11.3 19 12.3C17.4 13.1 15 13.1 13 12.4Z"
        transform="translate(1.7 0.8) scale(0.93 0.9)"
        fill="none"
        stroke="#f6dcb4"
        strokeWidth="0.5"
      />
      <path d="M-5.8 6.7H13L20.5 6.1V9.9L13 9.3H-5.8Z" fill="#1b1209" stroke="#0b0705" strokeWidth="0.6" />
      <path
        d="M-3.8 6.7V9.3M-1.8 6.7V9.3M0 6.7V9.3M1.8 6.7V9.3M3.6 6.7V9.3M5.4 6.7V9.3M7.2 6.7V9.3M9 6.7V9.3M10.8 6.7V9.3M12.4 6.7V9.3M14.8 6.6V9.4M17 6.4V9.6"
        stroke="#b9a77c"
        strokeWidth="0.35"
      />
      <circle cx="25" cy="8" r="3.6" fill="none" stroke="#8d5524" strokeWidth="1" />
      <circle cx="25" cy="8" r="3" fill="none" stroke="#f6dcb4" strokeWidth="0.45" strokeDasharray="0.6 0.5" />
      <circle cx="25" cy="8" r="2.4" fill="#1f140a" />
      <rect x="30.4" y="5.8" width="2" height="4.4" rx="0.5" fill="#1f140a" />
      <rect x="31.1" y="6.1" width="0.5" height="3.8" fill="#f1f3f5" />
      <path
        d="M-5.8 7.1H30.8M-5.8 7.5H30.8M-5.8 7.9H30.8M-5.8 8.3H30.8M-5.8 8.7H30.8M-5.8 9.1H30.8"
        stroke="#d5d9de"
        strokeWidth="0.2"
        opacity="0.85"
      />
    </g>
  ),
}

export default guitar
