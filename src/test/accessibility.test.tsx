// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { DressUpDuck } from '@/components/DressUpDuck'

beforeEach(() => {
  sessionStorage.setItem('duck-outfit', '{}')
  localStorage.clear()
  render(<DressUpDuck locale="pt" />)
})
afterEach(() => {
  cleanup()
  sessionStorage.clear()
})

const button = (name: string) => screen.getByRole('button', { name })
const tab = (name: string | RegExp) => screen.getByRole('tab', { name })

describe('teclado e leitor de tela', () => {
  it('o Limpar continua focável depois de tirar tudo', () => {
    fireEvent.click(button('Coroa'))
    const clear = button('Limpar')
    expect(clear.getAttribute('aria-disabled')).toBe('false')

    clear.focus()
    fireEvent.click(clear)

    expect(clear.getAttribute('aria-disabled')).toBe('true')
    expect(clear.hasAttribute('disabled')).toBe(false)
    expect(document.activeElement).toBe(clear)
  })

  it('só a aba selecionada entra na ordem do Tab', () => {
    const order = screen.getAllByRole('tab').map((item) => item.tabIndex)
    expect(order).toEqual([0, -1, -1, -1])
  })

  it.each([
    ['ArrowRight', 'Cabeça', 'Rosto'],
    ['ArrowLeft', 'Cabeça', 'Extras'],
    ['End', 'Cabeça', 'Extras'],
    ['Home', 'Extras', 'Cabeça'],
  ])('a tecla %s nas abas leva de %s para %s', (key, from, to) => {
    fireEvent.click(tab(from))
    tab(from).focus()

    fireEvent.keyDown(tab(from), { key })

    expect(document.activeElement).toBe(tab(to))
    expect(tab(to).getAttribute('aria-selected')).toBe('true')
  })

  it.each(['Imagens', 'Texto'])('no modo %s as setas percorrem os itens, com um só Tab', async (view) => {
    fireEvent.click(screen.getByRole('radio', { name: view }))
    const bow = button('Laço')

    act(() => bow.focus())
    fireEvent.keyDown(bow, { key: 'ArrowRight' })

    await waitFor(() => expect(document.activeElement).toBe(button('Coroa')))
    const items = [...screen.getByRole('toolbar').querySelectorAll('button')]
    expect(items.filter((item) => item.tabIndex === 0)).toHaveLength(1)
  })

  it('o nome da aba diz o que o patinho está vestindo', () => {
    fireEvent.click(button('Coroa'))
    expect(tab(/Cabeça/).textContent).toBe('Cabeça, vestindo Coroa')
    expect(tab(/Rosto/).textContent).toBe('Rosto')
  })

  it('o título do componente é um cabeçalho', () => {
    expect(screen.getByRole('heading', { level: 2, name: 'Vista o patinho' })).toBeTruthy()
  })

  it('o menu de salvar tem nome', () => {
    fireEvent.click(button('Salvar imagem'))
    expect(screen.getByRole('dialog', { name: 'Salvar imagem' })).toBeTruthy()
  })

  it('o quá é anunciado ao leitor de tela', () => {
    const status = screen.getByRole('status')
    expect(status.textContent).toBe('')

    fireEvent.click(button('Clique no patinho'))

    expect(status.textContent).toBe('Quá!')
  })
})
