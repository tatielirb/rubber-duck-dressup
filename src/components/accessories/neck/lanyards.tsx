// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { ReactNode } from 'react'
import type { Accessory } from '../types'

type Point = readonly [number, number]
type Motif = (index: number) => ReactNode

const strapWidth = 4
const straps: readonly (readonly [Point, Point])[] = [
  [
    [13, 34.5],
    [20, 46],
  ],
  [
    [32, 35],
    [21, 46],
  ],
]
const motifSteps = [0.2, 0.5, 0.78]

function Strap({ from, to, colors }: { from: Point; to: Point; colors: string[] }) {
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const length = Math.hypot(dx, dy)
  const normal = [dy / length, -dx / length]
  const band = strapWidth / colors.length
  const line = (offset: number) =>
    `M${(from[0] + normal[0] * offset).toFixed(2)} ${(from[1] + normal[1] * offset).toFixed(2)}L${(to[0] + normal[0] * offset).toFixed(2)} ${(to[1] + normal[1] * offset).toFixed(2)}`

  return (
    <g fill="none">
      <path d={line(0)} stroke="#495057" strokeWidth={strapWidth + 0.9} strokeLinecap="round" />
      {colors.map((color, index) => (
        <path key={index} d={line((index - (colors.length - 1) / 2) * band)} stroke={color} strokeWidth={band + 0.1} />
      ))}
    </g>
  )
}

function lanyard(id: string, colors: string[], pendant: ReactNode, motif?: Motif): Accessory {
  return {
    id,
    slot: 'neck',
    art: (
      <g>
        {straps.map(([from, to], strap) => (
          <g key={strap}>
            <Strap from={from} to={to} colors={colors} />
            {motif &&
              motifSteps.map((step, position) => (
                <g
                  key={step}
                  transform={`translate(${(from[0] + (to[0] - from[0]) * step).toFixed(2)} ${(from[1] + (to[1] - from[1]) * step).toFixed(2)})`}
                >
                  {motif(strap * motifSteps.length + position)}
                </g>
              ))}
          </g>
        ))}
        <circle cx="20.5" cy="46.3" r="1.5" fill="none" stroke="#868e96" strokeWidth="0.9" />
        {pendant}
      </g>
    ),
  }
}

const rainbow = ['#e03131', '#f76707', '#fab005', '#40c057', '#4c6ef5', '#9c36b5']
const puzzleColors = ['#fab005', '#e03131', '#1c7ed6', '#40c057']

const medallion = (fill: string, stroke: string) => (
  <circle cx="20.5" cy="52.4" r="5.6" fill={fill} stroke={stroke} strokeWidth="1" />
)

const infinityPath =
  'M20 53.5C18 50.8 14.5 50.8 14.5 53.5C14.5 56.2 18 56.2 20 53.5C22 50.8 25.5 50.8 25.5 53.5C25.5 56.2 22 56.2 20 53.5Z'

const sunflower = (petals: number, petalRx: number, petalRy: number, petalOffset: number, centerRadius: number) => (
  <g>
    {Array.from({ length: petals }, (_, index) => (
      <ellipse
        key={index}
        cx="0"
        cy={-petalOffset}
        rx={petalRx}
        ry={petalRy}
        transform={`rotate(${(index * 360) / petals})`}
        fill="#ffd43b"
        stroke="#e8a500"
        strokeWidth="0.3"
      />
    ))}
    <circle r={centerRadius} fill="#7a4a12" stroke="#4a2c08" strokeWidth="0.3" />
  </g>
)

export const lanyardsunflower = lanyard(
  'lanyardsunflower',
  ['#2f9e44'],
  <g transform="translate(20.5 52.4)">
    <circle r="5.6" fill="#fff3bf" stroke="#e8a500" strokeWidth="0.8" />
    {sunflower(10, 1.4, 2.3, 3.2, 2.6)}
  </g>,
  () => sunflower(6, 0.5, 1, 1, 0.7),
)

const puzzleCells: readonly (readonly [number, number])[] = [
  [15.2, 47.1],
  [20.6, 47.1],
  [15.2, 52.5],
  [20.6, 52.5],
]

export const lanyardpuzzle = lanyard(
  'lanyardpuzzle',
  ['#1c7ed6'],
  <g>
    <rect x="14.2" y="46.1" width="12.6" height="12.6" rx="2.4" fill="#fff" stroke="#868e96" strokeWidth="1" />
    {puzzleCells.map(([x, y], index) => (
      <g key={index} fill={puzzleColors[index]}>
        <rect x={x} y={y} width="5.2" height="5.2" rx="1" />
        <circle cx={x + (index % 2 ? -0.2 : 5.4)} cy={y + 2.6} r="1" />
      </g>
    ))}
  </g>,
  (index) => (
    <g fill={puzzleColors[index % puzzleColors.length]}>
      <rect x="-1" y="-1" width="2" height="2" rx="0.4" />
      <circle cx="1.1" cy="0" r="0.5" />
    </g>
  ),
)

export const lanyardinfinity = lanyard(
  'lanyardinfinity',
  rainbow,
  <g>
    {medallion('#fff', '#868e96')}
    <g fill="none" strokeLinejoin="round" transform="translate(0.5 -1.1)">
      {rainbow.map((color, index) => (
        <path
          key={color}
          d={infinityPath}
          pathLength="6"
          stroke={color}
          strokeWidth="1.7"
          strokeDasharray="1 5"
          strokeDashoffset={-index}
        />
      ))}
    </g>
  </g>,
)

export const lanyardautism = lanyard(
  'lanyardautism',
  ['#1c7ed6'],
  <g>
    {medallion('#e7f5ff', '#1864ab')}
    <g fill="none" strokeLinejoin="round" transform="translate(0.5 -1.1)">
      {puzzleColors.map((color, index) => (
        <path
          key={color}
          d={infinityPath}
          pathLength="4"
          stroke={color}
          strokeWidth="1.7"
          strokeDasharray="1 3"
          strokeDashoffset={-index}
        />
      ))}
    </g>
  </g>,
  (index) => (
    <path
      d={infinityPath}
      transform="scale(0.28) translate(-20 -53.5)"
      fill="none"
      stroke={rainbow[index % rainbow.length]}
      strokeWidth="5"
    />
  ),
)

export const lanyardpurple = lanyard(
  'lanyardpurple',
  ['#6f42c1'],
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    {medallion('#6f42c1', '#4c2a91')}
    <path d="M20.5 53.6C17.9 52.4 17.9 49 20.5 49C23.1 49 23.1 52.4 20.5 53.6Z" stroke="#ffffff" strokeWidth="1.2" />
    <path d="M20.5 53.6L18 57.2M20.5 53.6L23 57.2" stroke="#ffffff" strokeWidth="1.3" />
  </g>,
)

const doodleColors = ['#fa5252', '#4c6ef5', '#fab005', '#40c057']

const whiteTiles: readonly (readonly [number, number])[] = [
  [15.6, 47.8],
  [20.2, 47.8],
  [15.6, 52.4],
  [20.2, 52.4],
]

export const lanyardwhite = lanyard(
  'lanyardwhite',
  ['#ffffff'],
  <g>
    <rect x="14.5" y="46.6" width="11" height="13" rx="1.6" fill="#fff" stroke="#868e96" strokeWidth="1" />
    {whiteTiles.map(([x, y], index) => (
      <g key={index}>
        <rect x={x} y={y} width="4.2" height="4.2" rx="1" fill={doodleColors[index]} />
        <circle cx={x + 2.1} cy={y + 2.1} r="0.9" fill="#fff" />
      </g>
    ))}
    <path d="M16.4 58H24.6" stroke="#ced4da" strokeWidth="0.9" strokeLinecap="round" />
  </g>,
  (index) => {
    const color = doodleColors[index % doodleColors.length]
    return index % 3 === 0 ? (
      <circle r="0.9" fill={color} />
    ) : index % 3 === 1 ? (
      <rect x="-0.9" y="-0.9" width="1.8" height="1.8" rx="0.3" fill={color} transform="rotate(20)" />
    ) : (
      <path d="M0 -1.1L1.1 0.9H-1.1Z" fill={color} />
    )
  },
)

export const lanyardtrans = lanyard(
  'lanyardtrans',
  ['#5bcefa', '#f5a9b8', '#ffffff', '#f5a9b8', '#5bcefa'],
  <g strokeLinejoin="round">
    <rect x="14.5" y="46.6" width="11" height="13" rx="1.6" fill="#fff" stroke="#868e96" strokeWidth="1" />
    <path
      d="M20 58C14.2 54.4 14.8 50.2 17.7 50.2C18.9 50.2 19.8 50.9 20 51.8C20.2 50.9 21.1 50.2 22.3 50.2C25.2 50.2 25.8 54.4 20 58Z"
      fill="#f5a9b8"
      stroke="#5bcefa"
      strokeWidth="1.3"
    />
    <circle cx="20" cy="53.4" r="1.5" fill="#fff" />
  </g>,
)
