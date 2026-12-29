// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'
import { farEye, nearEye } from '../shared/lenses'

const fixed = (value: number) => Number(value.toFixed(2))

const starPath = (outer: number, inner: number) =>
  Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 ? inner : outer
    const angle = (Math.PI / 5) * index - Math.PI / 2
    return `${index ? 'L' : 'M'}${fixed(radius * Math.cos(angle))} ${fixed(radius * Math.sin(angle))}`
  }).join('') + 'Z'

const spiralPath = (radius: number, turns: number) =>
  Array.from({ length: turns * 16 + 1 }, (_, index) => {
    const progress = index / (turns * 16)
    const angle = progress * turns * Math.PI * 2
    const reach = radius * progress
    return `${index ? 'L' : 'M'}${fixed(reach * Math.cos(angle))} ${fixed(reach * Math.sin(angle))}`
  }).join('')

const heartPath =
  'M0 4.8C-6.6 0.4 -5.6 -4.8 -2.8 -4.8C-1.3 -4.8 -0.3 -3.8 0 -2.7C0.3 -3.8 1.3 -4.8 2.8 -4.8C5.6 -4.8 6.6 0.4 0 4.8Z'

const bridge = 'M19.2 16.4Q20.7 15.5 21.7 16.4'
const temple = 'M32.8 15.4L44 13.5'

const shape = (id: string, path: string, fill: string, stroke: string, offset = 0): Accessory => ({
  id,
  slot: 'face',
  art: (
    <g fill={fill} fillOpacity="0.55" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d={path} transform={`translate(${nearEye[0]} ${nearEye[1] + offset})`} />
      <path d={path} transform={`translate(${farEye[0]} ${farEye[1] + offset})`} />
      <path d={bridge} fill="none" />
      <path d={temple} fill="none" />
    </g>
  ),
})

export const starglasses = shape('starglasses', starPath(7, 3.2), '#ffd43b', '#d9480f', 0.3)

export const heartglasses = shape('heartglasses', heartPath, '#ff6b9d', '#c2255c')

const spiral = spiralPath(4.6, 3)

export const hypnoglasses: Accessory = {
  id: 'hypnoglasses',
  slot: 'face',
  art: (
    <g stroke="#1b1530" strokeLinecap="round" strokeLinejoin="round">
      {[nearEye, farEye].map(([x, y], index) => (
        <g key={index} transform={`translate(${x} ${y})`}>
          <circle r="5.6" fill="#fff" strokeWidth="1.7" />
          <path data-spiral d={spiral} fill="none" strokeWidth="0.9" transform={index ? 'scale(-1 1)' : undefined} />
        </g>
      ))}
      <path d={bridge} fill="none" strokeWidth="1.7" />
      <path d={temple} fill="none" strokeWidth="1.7" />
    </g>
  ),
}
