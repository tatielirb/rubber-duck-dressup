// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { accessories } from '@/components/accessories'

const ids = ['mariocap', 'luigicap', 'wariocap', 'waluigicap', 'firefightercap']
const caps = ids.map((id) => accessories.find((item) => item.id === id))

describe('boinas dos encanadores e do bombeiro', () => {
  it('existem todas, no lugar da cabeça', () => {
    expect(caps.every(Boolean)).toBe(true)
    expect(caps.map((cap) => cap?.slot)).toEqual(['head', 'head', 'head', 'head', 'head'])
  })

  it('cada um tem a sua cor e um desenho diferente', () => {
    const colors = ['#e52521', '#2f9e44', '#ffd43b', '#5f3dc4', '#c92a2a']
    const markup = caps.map((cap) => renderToStaticMarkup(<svg>{cap!.art}</svg>))
    markup.forEach((html, index) => expect(html).toContain(`fill="${colors[index]}"`))
    expect(new Set(markup).size).toBe(5)
  })
})
