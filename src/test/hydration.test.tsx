// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { accessories } from '@/components/accessories'
import { bezier } from '@/components/accessories/shared/geometry'

// cos, sin e atan2 podem divergir na última casa decimal entre o servidor (Node) e o navegador.
// Isso quebra a hidratação do Next.js, então esses valores precisam sair arredondados.
const decimals = (value: number) => (String(value).split('.')[1] ?? '').length

describe('hidratação', () => {
  it('arredonda o resultado da curva (usa atan2)', () => {
    const point = bezier(0.37, [1, 2], [13, 4], [27, 9])
    expect([point.x, point.y, point.angle].map(decimals).every((count) => count <= 2)).toBe(true)
  })

  it('desenha as flores com coordenadas arredondadas (usa cos e sin)', () => {
    const flowers = accessories.find((item) => item.id === 'flowers')!
    const html = renderToStaticMarkup(<svg>{flowers.art}</svg>)
    const coordinates = [...html.matchAll(/c[xy]="([\d.]+)"/g)].map((match) => match[1])
    expect(coordinates.length).toBeGreaterThan(0)
    expect(coordinates.every((value) => decimals(Number(value)) <= 2)).toBe(true)
  })
})
