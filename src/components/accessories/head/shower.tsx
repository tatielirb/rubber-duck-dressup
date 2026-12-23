// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const shower: Accessory = {
  id: 'shower',
  slot: 'head',
  art: (
    <g transform="translate(0 -1.5)" strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M6.8 12.6Q10 15.4 13 13.2Q16 15.4 19 13.4Q22 15.4 25 13.4Q28 15.4 31 13.4Q34 15.4 37 13.2Q40 15.4 43.2 12.6L43.5 11Q25 6 6.5 11Z"
        fill="#8fd8fa"
        stroke="#2b8ac6"
        strokeWidth="1.1"
      />
      <path
        d="M6.5 11Q2.5 -8 25 -8.5Q47.5 -8 43.5 11Q25 6 6.5 11Z"
        fill="#4cc2f6"
        stroke="#2b8ac6"
        strokeWidth="1.2"
      />
      <path d="M6.5 11Q25 6 43.5 11" fill="none" stroke="#1c7ed6" strokeWidth="1.7" />
      <path d="M10 -1Q14 -6 21 -7" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.3" />
      <g fill="#fff">
        {[
          [12, 0.5],
          [19, -4],
          [27, -5.2],
          [35, -2.5],
          [40, 3.5],
          [14.5, 6],
          [22.5, 1.5],
          [31, 2.5],
          [36.5, 7],
          [9, 6],
          [26, 7.2],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.15" />
        ))}
      </g>
      <path
        d="M17.5 9.4Q12.5 5.8 12 9.4Q12.5 12.6 17.5 9.4ZM17.5 9.4Q22.5 5.8 23 9.4Q22.5 12.6 17.5 9.4Z"
        fill="#4dabf7"
        stroke="#1c7ed6"
        strokeWidth="0.9"
      />
      <circle cx="17.5" cy="9.4" r="1.3" fill="#1c7ed6" />
    </g>
  ),
}

export default shower
