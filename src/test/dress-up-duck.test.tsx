import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '@/i18n'
import pt from '@/locales/pt.json'
import { DressUpDuck } from '@/components/DressUpDuck'

const renderDuck = () =>
  render(
    <I18nextProvider i18n={i18n}>
      <DressUpDuck />
    </I18nextProvider>,
  )

beforeEach(async () => {
  await i18n.changeLanguage('pt')
  sessionStorage.setItem('duck-outfit', '{}')
})
afterEach(() => {
  cleanup()
  sessionStorage.clear()
  vi.restoreAllMocks()
})

describe('patinho vestível', () => {
  it('sorteia um visual quando a pessoa chega ao site', () => {
    sessionStorage.clear()
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]').length).toBeGreaterThan(0)
    expect(sessionStorage.getItem('duck-outfit')).not.toBeNull()
  })

  it('sempre sorteia pelo menos um acessório', () => {
    sessionStorage.clear()
    vi.spyOn(Math, 'random').mockReturnValue(0.99)
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]').length).toBeGreaterThan(0)
  })

  it('mantém o visual durante a visita, sem sortear de novo', () => {
    sessionStorage.clear()
    const first = renderDuck()
    const saved = sessionStorage.getItem('duck-outfit')
    first.unmount()

    renderDuck()
    expect(sessionStorage.getItem('duck-outfit')).toBe(saved)
  })

  it('respeita quando a pessoa tira tudo, sem sortear de novo', () => {
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]')).toHaveLength(0)
  })

  it('começa sem acessórios', () => {
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]')).toHaveLength(0)
  })

  it('veste e tira um acessório ao clicar', () => {
    const { container } = renderDuck()
    const bow = screen.getByRole('button', { name: 'Laço' })

    fireEvent.click(bow)
    expect(bow.getAttribute('aria-pressed')).toBe('true')
    expect(container.querySelector('[data-accessory="bow"]')).not.toBeNull()

    fireEvent.click(bow)
    expect(bow.getAttribute('aria-pressed')).toBe('false')
    expect(container.querySelector('[data-accessory="bow"]')).toBeNull()
  })

  it('só aceita um acessório por categoria', () => {
    const { container } = renderDuck()
    fireEvent.click(screen.getByRole('button', { name: 'Laço' }))
    fireEvent.click(screen.getByRole('button', { name: 'Coroa' }))

    expect(container.querySelector('[data-accessory="bow"]')).toBeNull()
    expect(container.querySelector('[data-accessory="crown"]')).not.toBeNull()
  })

  it('lembra da escolha ao voltar', () => {
    renderDuck()
    fireEvent.click(screen.getByRole('tab', { name: 'Pescoço' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pérolas' }))
    cleanup()

    const { container } = renderDuck()
    expect(container.querySelector('[data-accessory="pearls"]')).not.toBeNull()
  })

  it('ignora valores inválidos guardados', () => {
    sessionStorage.setItem('duck-outfit', '{"head":"capacete"}')
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]')).toHaveLength(0)
  })

  it('troca de categoria pelas abas', () => {
    renderDuck()
    expect(screen.queryByRole('button', { name: 'Laço' })).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Gravata' })).toBeNull()

    fireEvent.click(screen.getByRole('tab', { name: 'Pescoço' }))
    expect(screen.queryByRole('button', { name: 'Gravata' })).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Laço' })).toBeNull()
  })

  it('limpa tudo', () => {
    const { container } = renderDuck()
    fireEvent.click(screen.getByRole('button', { name: 'Coroa' }))
    fireEvent.click(screen.getByRole('tab', { name: 'Rosto' }))
    fireEvent.click(screen.getByRole('button', { name: 'Batom e blush' }))
    fireEvent.click(screen.getByRole('button', { name: 'Limpar' }))

    expect(container.querySelectorAll('[data-accessory]')).toHaveLength(0)
  })

  it('o patinho fala ao ser clicado', () => {
    renderDuck()
    fireEvent.click(screen.getByRole('button', { name: 'Clique no patinho' }))
    expect(screen.queryByText('Quá!')).not.toBeNull()
  })
})

describe('modo de exibição', () => {
  beforeEach(() => localStorage.clear())

  it('começa mostrando a imagem de cada item', () => {
    const { container } = renderDuck()
    expect(screen.getByRole('radio', { name: 'Imagens' }).getAttribute('aria-checked')).toBe('true')
    const tiles = container.querySelectorAll('[role="tabpanel"] button')
    expect(tiles.length).toBeGreaterThan(10)
    for (const tile of tiles) expect(tile.querySelector('svg')).not.toBeNull()
  })

  it('mostra só o item na imagem, sem o patinho', () => {
    const { container } = renderDuck()
    for (const tile of container.querySelectorAll('[role="tabpanel"] button')) {
      expect(tile.querySelector('[data-duck]')).toBeNull()
    }
  })

  it('troca para texto, sem imagens', () => {
    const { container } = renderDuck()
    fireEvent.click(screen.getByRole('radio', { name: 'Texto' }))
    expect(screen.getByRole('radio', { name: 'Texto' }).getAttribute('aria-checked')).toBe('true')
    expect(container.querySelectorAll('[role="tabpanel"] svg').length).toBe(0)
  })

  it('veste e tira o item pelo modo imagens, mantendo as categorias', () => {
    renderDuck()
    fireEvent.click(screen.getByRole('tab', { name: /Rosto/ }))
    const item = screen.getByRole('button', { name: /Bigode/ })
    fireEvent.click(item)
    expect(item.getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(item)
    expect(item.getAttribute('aria-pressed')).toBe('false')
  })

  it('lembra o modo escolhido', () => {
    renderDuck()
    fireEvent.click(screen.getByRole('radio', { name: 'Texto' }))
    cleanup()
    renderDuck()
    expect(screen.getByRole('radio', { name: 'Texto' }).getAttribute('aria-checked')).toBe('true')
  })
})

describe('cor do patinho', () => {
  beforeEach(() => localStorage.clear())

  it('oferece as 7 cores, começando no amarelo', () => {
    renderDuck()
    const colors = screen.getAllByRole('radio').filter((radio) => radio.getAttribute('title'))
    expect(colors.map((radio) => radio.getAttribute('aria-label'))).toEqual([
      'Amarelo',
      'Rosa',
      'Azul',
      'Roxo',
      'Verde',
      'Branco',
      'Preto',
    ])
    expect(screen.getByRole('radio', { name: 'Amarelo' }).getAttribute('aria-checked')).toBe('true')
  })

  it('pinta o patinho e lembra a cor escolhida', () => {
    const { container } = renderDuck()
    const body = () => container.querySelector('[data-duck] g')?.getAttribute('fill')
    expect(body()).toBe('#FFD60A')
    fireEvent.click(screen.getByRole('radio', { name: 'Rosa' }))
    expect(body()).toBe('#FF9CC8')
    expect(localStorage.getItem('duck-color')).toBe('pink')
    cleanup()
    const again = renderDuck()
    expect(again.container.querySelector('[data-duck] g')?.getAttribute('fill')).toBe('#FF9CC8')
  })

  it('ignora uma cor guardada que não existe', () => {
    localStorage.setItem('duck-color', 'preto')
    renderDuck()
    expect(screen.getByRole('radio', { name: 'Amarelo' }).getAttribute('aria-checked')).toBe('true')
  })

  it('o Surpreenda-me também sorteia a cor', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99)
    renderDuck()
    fireEvent.click(screen.getByRole('button', { name: 'Surpreenda-me' }))
    expect(localStorage.getItem('duck-color')).toBe('black')
  })

  it('no patinho preto os itens ganham contorno claro', () => {
    const { container } = renderDuck()
    expect(container.querySelector('[data-dark-body]')).toBeNull()
    fireEvent.click(screen.getByRole('radio', { name: 'Preto' }))
    expect(container.querySelector('[data-duck][data-dark-body]')).not.toBeNull()
  })

  it('todas as cores têm nome em português, inglês e espanhol', async () => {
    const { duckColorIds } = await import('@/lib/duckColors')
    const en = (await import('@/locales/en.json')).default
    const es = (await import('@/locales/es.json')).default
    for (const id of duckColorIds) {
      for (const messages of [pt, en, es]) expect(messages.dress.colors).toHaveProperty(id)
    }
  })
})

describe('acessórios', () => {
  it('todos têm nome em português, inglês e espanhol', async () => {
    const { accessories } = await import('@/components/DuckAccessories')
    const en = (await import('@/locales/en.json')).default
    const es = (await import('@/locales/es.json')).default

    for (const { id } of accessories) {
      for (const messages of [pt, en, es]) {
        expect(messages.dress.items).toHaveProperty(id)
      }
    }
  })

  it('não repete identificadores', async () => {
    const { accessories } = await import('@/components/DuckAccessories')
    const ids = accessories.map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
