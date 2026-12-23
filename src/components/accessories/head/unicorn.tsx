// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const unicorn: Accessory = {
  id: 'unicorn',
  slot: 'head',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M12.6 9Q11.6 1.6 16 -0.6Q19.4 3 19.4 7.4Z" fill="#fff" stroke="#ced4da" strokeWidth="1" />
      <path d="M14.4 7Q14 3.4 16.2 2Q17.4 4 17.4 6.4Z" fill="#ffb3d9" />
      <path d="M37.4 9Q38.4 1.6 34 -0.6Q30.6 3 30.6 7.4Z" fill="#fff" stroke="#ced4da" strokeWidth="1" />
      <path d="M35.6 7Q36 3.4 33.8 2Q32.6 4 32.6 6.4Z" fill="#ffb3d9" />
      <g transform="rotate(-8 25 7)">
        <path d="M20.2 7.8L25 -10.4L29.8 7.8Q25 10.2 20.2 7.8Z" fill="#fff3bf" stroke="#e8a500" strokeWidth="1.1" />
        <path
          d="M21.2 3.4L28.8 1.4M22.2 -0.6L27.8 -2.4M23.2 -4.6L26.8 -5.8"
          fill="none"
          stroke="#ff8fc7"
          strokeWidth="1.3"
        />
        <path d="M23 6.2Q23.6 -0.4 24.4 -6" fill="none" stroke="#fff" strokeWidth="0.9" opacity="0.8" />
      </g>
      <path
        d="M34 -8L34.9 -5.8L37.1 -4.9L34.9 -4L34 -1.8L33.1 -4L30.9 -4.9L33.1 -5.8Z"
        fill="#ffd43b"
        stroke="none"
      />
    </g>
  ),
}

export default unicorn
