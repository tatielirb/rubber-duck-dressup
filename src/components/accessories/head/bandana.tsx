// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const bandana: Accessory = {
  id: 'bandana',
  slot: 'head',
  art: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g fill="#e03131" stroke="#a61e1e" strokeWidth="1.1">
        <path d="M18 4.6Q30 1.5 38.5 9.5Q42.4 14 41.8 22.5L36 21.5Q36.4 15.5 33 12Q27 7.5 18 9Z" />
        <path d="M18 4.6Q11 5.5 9.3 12.6L12.6 13.2Q13.5 10 18 9Z" />
        <path d="M17 6Q10 1 7.5 -6Q15 -5 19.5 4.5Z" />
        <path d="M19.5 5.5Q27 -3.5 36.5 0.5Q37.5 5.5 29 7.8Q24 8.3 19.5 7Z" />
      </g>
      <path d="M19 6Q14 1 11 -3M22 5.2Q29 0.5 34 1.2" fill="none" stroke="#a61e1e" strokeWidth="0.7" />
      <g fill="#fff">
        {[
          [24, 5.8],
          [29.5, 5.6],
          [34.6, 9.6],
          [37.8, 13.6],
          [38.6, 18.8],
          [12, 10.6],
          [11.2, -0.6],
          [31, 2.4],
          [25.5, 3.6],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="0.95" />
        ))}
      </g>
      <circle cx="18.2" cy="6.8" r="3" fill="#c92a2a" stroke="#a61e1e" strokeWidth="1" />
      <circle cx="17.5" cy="6.2" r="0.8" fill="#fff" />
    </g>
  ),
}

export default bandana
