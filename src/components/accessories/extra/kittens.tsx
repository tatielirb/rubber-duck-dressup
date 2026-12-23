// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory } from '../types'

type KittenLook = {
  fur: string
  edge: string
  earInner: string
  muzzle: string
  eye: string
  nose: string
  stripe?: string
}

function Kitten({ fur, edge, earInner, muzzle, eye, nose, stripe }: KittenLook) {
  return (
    <g transform="translate(-5 36)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M16.5 22Q23.6 22 22.4 14.4" fill="none" stroke={edge} strokeWidth="4" />
      <path d="M16.5 22Q23.6 22 22.4 14.4" fill="none" stroke={fur} strokeWidth="2.4" />
      <ellipse cx="11" cy="18" rx="6.8" ry="6.2" fill={fur} stroke={edge} strokeWidth="0.9" />
      <ellipse cx="11" cy="19.4" rx="3.6" ry="4" fill={muzzle} opacity="0.85" />
      <ellipse cx="8" cy="23.4" rx="2.3" ry="1.3" fill={fur} stroke={edge} strokeWidth="0.8" />
      <ellipse cx="14" cy="23.4" rx="2.3" ry="1.3" fill={fur} stroke={edge} strokeWidth="0.8" />
      {stripe && (
        <g fill="none" stroke={stripe} strokeWidth="1">
          <path d="M5.2 15.6Q7 16.2 7.6 17.8M5 19Q6.8 19.4 7.4 20.8M16.8 15.6Q15 16.2 14.4 17.8M17 19Q15.2 19.4 14.6 20.8" />
        </g>
      )}
      <path d="M4.2 5L4.4 -1.4L9.4 2.2Z" fill={fur} stroke={edge} strokeWidth="0.9" />
      <path d="M17.8 5L17.6 -1.4L12.6 2.2Z" fill={fur} stroke={edge} strokeWidth="0.9" />
      <path d="M5.6 3.4L5.7 0.4L7.8 2.2Z" fill={earInner} />
      <path d="M16.4 3.4L16.3 0.4L14.2 2.2Z" fill={earInner} />
      <ellipse cx="11" cy="8" rx="7.8" ry="6.6" fill={fur} stroke={edge} strokeWidth="0.9" />
      {stripe && (
        <g fill="none" stroke={stripe} strokeWidth="1">
          <path d="M9.4 2.2V4.4M11 1.8V4.2M12.6 2.2V4.4M3.5 7.4Q5 7.6 5.6 8.8M18.5 7.4Q17 7.6 16.4 8.8" />
        </g>
      )}
      <ellipse cx="11" cy="10.6" rx="3.6" ry="2.5" fill={muzzle} />
      <circle cx="7.9" cy="8" r="1.7" fill={eye} stroke="#1b1530" strokeWidth="0.5" />
      <circle cx="14.1" cy="8" r="1.7" fill={eye} stroke="#1b1530" strokeWidth="0.5" />
      <circle cx="7.9" cy="8.1" r="1" fill="#1b1530" />
      <circle cx="14.1" cy="8.1" r="1" fill="#1b1530" />
      <circle cx="7.4" cy="7.5" r="0.5" fill="#fff" />
      <circle cx="13.6" cy="7.5" r="0.5" fill="#fff" />
      <path d="M10 9.8H12L11 10.9Z" fill={nose} />
      <path d="M11 10.9Q10.2 12 9.2 11.6M11 10.9Q11.8 12 12.8 11.6" fill="none" stroke="#5c3a17" strokeWidth="0.5" />
      <ellipse cx="5.4" cy="10.4" rx="1.3" ry="0.8" fill="#ff8fab" opacity="0.55" />
      <ellipse cx="16.6" cy="10.4" rx="1.3" ry="0.8" fill="#ff8fab" opacity="0.55" />
      <path d="M3.2 9.8L0.4 9.2M3.2 11L0.6 11.6M18.8 9.8L21.6 9.2M18.8 11L21.4 11.6" fill="none" stroke="#adb5bd" strokeWidth="0.4" />
    </g>
  )
}

const kittens: Record<string, KittenLook> = {
  blackcat: { fur: '#343a40', edge: '#0b0b0f', earInner: '#ff8fab', muzzle: '#495057', eye: '#ffd43b', nose: '#ff8fab' },
  orangecat: {
    fur: '#ffa94d',
    edge: '#d9480f',
    earInner: '#ffc9c9',
    muzzle: '#ffe8cc',
    eye: '#8ce99a',
    nose: '#ff8fab',
    stripe: '#f08c00',
  },
  whitecat: { fur: '#ffffff', edge: '#adb5bd', earInner: '#ffc9d9', muzzle: '#f8f9fa', eye: '#74c0fc', nose: '#ff8fab' },
  tabbycat: {
    fur: '#b08968',
    edge: '#6f4e37',
    earInner: '#ffc9c9',
    muzzle: '#f1e3d3',
    eye: '#ffd43b',
    nose: '#ff8fab',
    stripe: '#6f4e37',
  },
}

export const blackcat: Accessory = {
  id: 'blackcat',
  slot: 'extra',
  art: <Kitten {...kittens.blackcat} />,
}

export const orangecat: Accessory = {
  id: 'orangecat',
  slot: 'extra',
  art: <Kitten {...kittens.orangecat} />,
}

export const whitecat: Accessory = {
  id: 'whitecat',
  slot: 'extra',
  art: <Kitten {...kittens.whitecat} />,
}

export const tabbycat: Accessory = {
  id: 'tabbycat',
  slot: 'extra',
  art: <Kitten {...kittens.tabbycat} />,
}
