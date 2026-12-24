// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

const flowerColors = ['#ff8fb8', '#ffffff', '#c9b6ff', '#ff8fb8', '#ffffff']

const flowerSpots = [
  [11.1, 13],
  [17, 7.1],
  [25, 5],
  [33, 7.1],
  [38.9, 13],
]

// Arredonda: o servidor e o navegador podem divergir na última casa decimal de cos/sin, o que quebra a hidratação.
const petal = (center: number, fn: (radians: number) => number, angle: number) =>
  Number((center + 2.2 * fn((angle * Math.PI) / 180)).toFixed(2))

function Flower({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <circle
          key={angle}
          cx={petal(x, Math.cos, angle)}
          cy={petal(y, Math.sin, angle)}
          r="1.7"
          fill={color}
          stroke="#c2255c"
          strokeWidth="0.5"
        />
      ))}
      <circle cx={x} cy={y} r="1.3" fill="#ff8a00" />
    </g>
  )
}

const flowers: Accessory = {
  id: 'flowers',
  slot: 'head',
  art: (
    <g>
      {flowerSpots.map(([x, y], index) => (
        <Flower key={index} x={x} y={y} color={flowerColors[index]} />
      ))}
    </g>
  ),
}

export default flowers
