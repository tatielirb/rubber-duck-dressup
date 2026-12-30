// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DressUpDuck } from '@/components/DressUpDuck'

const save = vi.hoisted(() => vi.fn())
vi.mock('@/lib/exportImage', async (original) => ({
  ...(await original<typeof import('@/lib/exportImage')>()),
  saveDuckImage: save,
}))

const onEvent = vi.fn()
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))

beforeEach(() => {
  sessionStorage.setItem('duck-outfit', '{}')
  save.mockReset()
  onEvent.mockReset()
  render(<DressUpDuck locale="pt" onEvent={onEvent} />)
})
afterEach(() => {
  cleanup()
  sessionStorage.clear()
  localStorage.clear()
})

describe('eventos', () => {
  it('avisa quando veste um acessório, mas não quando tira', () => {
    click('Laço')
    click('Laço')

    expect(onEvent.mock.calls).toEqual([['accessory_selected', { accessory: 'bow', slot: 'head' }]])
  })

  it('avisa a cor escolhida', () => {
    fireEvent.click(screen.getByRole('radio', { name: 'Rosa' }))

    expect(onEvent.mock.calls).toEqual([['color_changed', { color: 'pink' }]])
  })

  it('conta surpresa como um evento só', () => {
    click('Surpreenda-me')

    expect(onEvent.mock.calls).toEqual([['surprise_clicked']])
  })

  it('avisa quando tira tudo e quando cutuca o pato', () => {
    click('Laço')
    onEvent.mockReset()

    click('Limpar')
    click('Clique no patinho')

    expect(onEvent.mock.calls).toEqual([['outfit_cleared'], ['duck_poked']])
  })

  it('avisa o formato da imagem salva', async () => {
    click('Salvar imagem')
    click(/^Story/)

    await waitFor(() => expect(onEvent).toHaveBeenCalledWith('image_saved', { format: 'story' }))
  })

  it('avisa quando a imagem falha', async () => {
    save.mockRejectedValueOnce(new Error('falhou'))
    click('Salvar imagem')
    click(/^Avatar/)

    await waitFor(() => expect(onEvent).toHaveBeenCalledWith('image_save_failed', { format: 'avatar' }))
    expect(onEvent).not.toHaveBeenCalledWith('image_saved', expect.anything())
  })
})
