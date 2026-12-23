// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from '@/App'
import i18n from '@/i18n'

beforeEach(async () => {
  sessionStorage.setItem('duck-outfit', '{}')
  document.documentElement.className = 'dark'
  await i18n.changeLanguage('pt')
})
afterEach(() => {
  cleanup()
  sessionStorage.clear()
  localStorage.clear()
})

describe('página', () => {
  it('troca o idioma e lembra a escolha', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('radio', { name: 'English' }))
    expect(await screen.findByText('Dress up the duck')).toBeTruthy()
    expect(localStorage.getItem('lang')).toBe('en')
    expect(document.documentElement.lang).toBe('en')
  })

  it('alterna entre modo escuro e claro e lembra a escolha', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Alternar entre modo escuro e claro' }))
    expect(document.documentElement.classList.contains('light')).toBe(true)
    expect(localStorage.getItem('theme')).toBe('light')
    fireEvent.click(screen.getByRole('button', { name: 'Alternar entre modo escuro e claro' }))
    expect(document.documentElement.classList.contains('light')).toBe(false)
    expect(localStorage.getItem('theme')).toBe('dark')
  })

  it('o rodapé leva ao portfólio no domínio próprio', () => {
    render(<App />)
    const link = screen.getByRole('link', { name: 'Ver portfólio' })
    expect(link.getAttribute('href')).toBe('https://www.tatielirb.com.br/')
  })
})
