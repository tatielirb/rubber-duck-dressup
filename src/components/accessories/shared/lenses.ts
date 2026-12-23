// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
export const dark = { fill: '#2b2548', stroke: '#8a83b5', strokeWidth: 1, strokeLinejoin: 'round' } as const

export const lensScale = 0.8

export const nearEye = [27, 17] as const

export const farEye = [14.5, 16.7] as const

export const lens = (center: readonly [number, number], eye: readonly [number, number], flip = false, size = lensScale) => {
  const k = flip ? -size : size
  return `translate(${eye[0] - k * center[0]} ${eye[1] - size * center[1]}) scale(${k} ${size})`
}

export const stroke = (width: number) => width / lensScale
