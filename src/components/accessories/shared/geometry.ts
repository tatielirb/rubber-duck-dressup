// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
export const rad = (deg: number) => (deg * Math.PI) / 180

export const bezier = (
  t: number,
  a: readonly [number, number],
  b: readonly [number, number],
  c: readonly [number, number],
) => {
  const u = 1 - t
  const x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0]
  const y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]
  const dx = 2 * u * (b[0] - a[0]) + 2 * t * (c[0] - b[0])
  const dy = 2 * u * (b[1] - a[1]) + 2 * t * (c[1] - b[1])
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI }
}
