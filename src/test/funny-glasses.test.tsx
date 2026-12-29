// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { accessories } from '@/components/accessories'

const ids = ['starglasses', 'heartglasses', 'hypnoglasses']
const find = (id: string) => accessories.find((item) => item.id === id)
const markup = (id: string) => renderToStaticMarkup(<svg>{find(id)!.art}</svg>)

describe('óculos de estrela, coração e hipnótico', () => {
  it('existem e ficam no rosto', () => {
    expect(ids.map((id) => find(id)?.slot)).toEqual(['face', 'face', 'face'])
  })

  it('cada um tem um desenho próprio', () => {
    expect(new Set(ids.map(markup)).size).toBe(3)
  })

  it('a estrela é amarela e o coração é rosa', () => {
    expect(markup('starglasses')).toContain('#ffd43b')
    expect(markup('heartglasses')).toContain('#ff6b9d')
  })

  it('o hipnótico tem uma espiral em cada lente', () => {
    expect(markup('hypnoglasses').match(/data-spiral/g)).toHaveLength(2)
  })

  it('o desenho é sempre o mesmo, sem diferença entre servidor e navegador', () => {
    expect(markup('hypnoglasses')).toBe(markup('hypnoglasses'))
    expect(markup('hypnoglasses')).not.toMatch(/\d\.\d{3,}/)
    expect(markup('starglasses')).not.toMatch(/\d\.\d{3,}/)
  })
})
