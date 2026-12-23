// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import * as library from '@/index'
import { createText, resolveLocale } from '@/lib/text'

beforeEach(() => {
  sessionStorage.setItem('duck-outfit', '{}')
})
afterEach(() => {
  cleanup()
  sessionStorage.clear()
  localStorage.clear()
})

describe('pacote', () => {
  it('exporta o componente, os dados e as funções de imagem', () => {
    expect(Object.keys(library).sort()).toEqual(
      [
        'DressDuck',
        'DressUpDuck',
        'accessories',
        'duckColorIds',
        'duckColors',
        'imageFormats',
        'renderDuckPng',
        'saveDuckImage',
        'slots',
      ].sort(),
    )
    expect(library.accessories.length).toBeGreaterThan(50)
  })
})

describe('idioma', () => {
  it('aceita variações regionais e cai no inglês para idiomas desconhecidos', () => {
    expect(resolveLocale('pt-BR')).toBe('pt')
    expect(resolveLocale('es-MX')).toBe('es')
    expect(resolveLocale('EN-us')).toBe('en')
    expect(resolveLocale('fr')).toBe('en')
    expect(resolveLocale(undefined)).toBe('en')
  })

  it('devolve a chave quando o texto não existe', () => {
    expect(createText('pt')('dress.nao-existe')).toBe('dress.nao-existe')
    expect(createText('es')('dress.save.button')).toBe('Guardar imagen')
  })

  it.each([
    ['pt', 'Vista o patinho'],
    ['en', 'Dress up the duck'],
    ['es', 'Viste al patito'],
    ['pt-BR', 'Vista o patinho'],
    ['fr', 'Dress up the duck'],
  ])('mostra os textos em %s', (locale, title) => {
    render(<library.DressUpDuck locale={locale} />)
    expect(screen.getAllByText(title).length).toBeGreaterThan(0)
  })
})

describe('chaves do navegador', () => {
  it('usa o prefixo `duck` por padrão', () => {
    render(<library.DressUpDuck locale="pt" />)
    fireEvent.click(screen.getByRole('radio', { name: 'Rosa' }))
    expect(localStorage.getItem('duck-color')).toBe('pink')
  })

  it('usa o prefixo informado, sem tocar nas chaves padrão', () => {
    sessionStorage.setItem('meu-outfit', '{}')
    render(<library.DressUpDuck locale="pt" storagePrefix="meu" />)
    fireEvent.click(screen.getByRole('radio', { name: 'Rosa' }))
    expect(localStorage.getItem('meu-color')).toBe('pink')
    expect(localStorage.getItem('duck-color')).toBeNull()
  })

  it('aceita uma classe do site na raiz, que também recebe as cores do tema', () => {
    const { container } = render(<library.DressUpDuck locale="pt" className="minha-classe" />)
    expect(container.firstElementChild?.classList.contains('rdd')).toBe(true)
    expect(container.firstElementChild?.classList.contains('minha-classe')).toBe(true)
  })
})
