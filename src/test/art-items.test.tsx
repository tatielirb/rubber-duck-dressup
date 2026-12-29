// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { accessories } from '@/components/accessories'
import { DressDuck } from '@/components/DressDuck'
import { duckColors } from '@/lib/duckColors'

const find = (id: string) => accessories.find((item) => item.id === id)
const markup = (id: string) => renderToStaticMarkup(<svg>{find(id)!.art}</svg>)

describe('pincel, cavalete e mochila', () => {
  it('ficam nos extras', () => {
    expect(['paintbrush', 'easel', 'backpack'].map((id) => find(id)?.slot)).toEqual(['extra', 'extra', 'extra'])
  })

  it('o cavalete fica atrás do patinho', () => {
    expect(find('easel')?.behind).toBe(true)
  })

  it('o quadro do cavalete mostra um pato de borracha', () => {
    expect(markup('easel')).toContain('data-rubber-duck')
  })

  it('o pato do quadro usa a cor do patinho principal', () => {
    const easel = find('easel')!
    expect(markup('easel')).toContain('var(--duck-body')
    const pink = renderToStaticMarkup(<DressDuck colors={duckColors.pink} behind={easel.art} />)
    expect(pink).toContain('--duck-body:#FF9CC8')
    expect(pink).toContain('--duck-edge:#D9578F')
    const black = renderToStaticMarkup(<DressDuck colors={duckColors.black} behind={easel.art} />)
    expect(black).toContain('--duck-eye-ring:#FFFFFF')
  })
})

describe('cordões de identificação inclusiva', () => {
  const ids = ['lanyardsunflower', 'lanyardpuzzle', 'lanyardinfinity', 'lanyardautism', 'lanyardpurple', 'lanyardwhite']

  it('ficam no pescoço, ao lado do crachá de dev', () => {
    expect(find('badge')?.slot).toBe('neck')
    expect(ids.map((id) => find(id)?.slot)).toEqual(ids.map(() => 'neck'))
  })

  it('cada um tem um desenho próprio', () => {
    expect(new Set(ids.map(markup)).size).toBe(ids.length)
  })

  it('o do girassol tem fita verde e girassóis de miolo marrom', () => {
    const html = markup('lanyardsunflower')
    expect(html).toContain('#2f9e44')
    expect(html).toContain('#ffd43b')
    expect(html).toContain('#7a4a12')
  })

  it('o do infinito colorido tem a fita nas cores do arco-íris', () => {
    const html = markup('lanyardinfinity')
    for (const color of ['#e03131', '#fab005', '#40c057', '#4c6ef5', '#9c36b5']) expect(html).toContain(color)
  })

  it('o roxo usa o roxo e o laço branco', () => {
    const html = markup('lanyardpurple')
    expect(html).toContain('#6f42c1')
    expect(html).toContain('#ffffff')
  })

  it('o trans usa as cores da bandeira', () => {
    const html = markup('lanyardtrans')
    expect(html).toContain('#5bcefa')
    expect(html).toContain('#f5a9b8')
  })

  it('o quebra-cabeça tem as peças coloridas', () => {
    const html = markup('lanyardpuzzle')
    for (const color of ['#fab005', '#e03131', '#1c7ed6', '#40c057']) expect(html).toContain(color)
  })
})
