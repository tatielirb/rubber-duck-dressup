import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DressUpDuck } from '@/components/DressUpDuck'
import i18n from '@/i18n'
import { exportViewBox, fitRect, imageFormats } from '@/lib/exportImage'

const save = vi.hoisted(() => vi.fn())
vi.mock('@/lib/exportImage', async (original) => ({
  ...(await original<typeof import('@/lib/exportImage')>()),
  saveDuckImage: save,
}))

beforeEach(async () => {
  await i18n.changeLanguage('pt')
  sessionStorage.setItem('duck-outfit', '{}')
  save.mockReset()
})
afterEach(() => {
  cleanup()
  sessionStorage.clear()
})

const renderDuck = () =>
  render(
    <I18nextProvider i18n={i18n}>
      <DressUpDuck />
    </I18nextProvider>,
  )

describe('formatos de imagem', () => {
  it('tem avatar, feed, story e horizontal, com as proporções certas', () => {
    const ratio = (id: string) => {
      const format = imageFormats.find((item) => item.id === id)!
      return format.width / format.height
    }
    expect(imageFormats.map((item) => item.id)).toEqual(['avatar', 'feed', 'story', 'wide'])
    expect(ratio('avatar')).toBe(1)
    expect(ratio('feed')).toBeCloseTo(4 / 5)
    expect(ratio('story')).toBeCloseTo(9 / 16)
    expect(ratio('wide')).toBeCloseTo(1.91, 1)
  })

  it('o patinho cabe em todos os formatos, centralizado e com margem', () => {
    for (const format of imageFormats) {
      const rect = fitRect(exportViewBox, format, format.padding)
      expect(rect.x).toBeGreaterThan(0)
      expect(rect.y).toBeGreaterThan(0)
      expect(rect.x + rect.width).toBeLessThan(format.width)
      expect(rect.y + rect.height).toBeLessThan(format.height)
      expect(rect.x * 2 + rect.width).toBeCloseTo(format.width)
      expect(rect.y * 2 + rect.height).toBeCloseTo(format.height)
      expect(rect.width / rect.height).toBeCloseTo(exportViewBox.width / exportViewBox.height)
    }
  })
})

describe('salvar imagem', () => {
  it('lista os formatos e salva o escolhido', async () => {
    renderDuck()
    fireEvent.click(screen.getByRole('button', { name: 'Salvar imagem' }))

    for (const name of ['Avatar', 'Feed (Instagram)', 'Story (Instagram)', 'Horizontal']) {
      expect(screen.getByRole('button', { name: new RegExp(`^${name.replace(/[()]/g, '\\$&')}`) })).toBeTruthy()
    }

    fireEvent.click(screen.getByRole('button', { name: /^Story/ }))
    await waitFor(() => expect(save).toHaveBeenCalledTimes(1))
    const [svg, format] = save.mock.calls[0]
    expect((svg as SVGSVGElement).hasAttribute('data-duck')).toBe(true)
    expect(format.id).toBe('story')
  })

  it('avisa quando não consegue gerar a imagem', async () => {
    save.mockRejectedValueOnce(new Error('falhou'))
    renderDuck()
    fireEvent.click(screen.getByRole('button', { name: 'Salvar imagem' }))
    fireEvent.click(screen.getByRole('button', { name: /^Avatar/ }))
    expect(await screen.findByRole('alert')).toBeTruthy()
  })
})
