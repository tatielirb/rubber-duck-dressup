// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { describe, expect, it } from 'vitest'
import { exportViewBox, fitRect, imageFormats } from '@/lib/exportImage'
import { frameLayout, frameStyles, isDarkColor } from '@/lib/exportFrame'

describe('moldura da imagem exportada', () => {
  it('a moldura cabe na imagem, com margem em volta, em todos os formatos', () => {
    for (const format of imageFormats) {
      const { frame } = frameLayout(format)
      expect(frame.x).toBeGreaterThan(0)
      expect(frame.y).toBeGreaterThan(0)
      expect(frame.x + frame.width).toBeLessThan(format.width)
      expect(frame.y + frame.height).toBeLessThan(format.height)
    }
  })

  it('o patinho cabe dentro da moldura em todos os formatos', () => {
    for (const format of imageFormats) {
      const { frame, area } = frameLayout(format)
      const duck = fitRect(exportViewBox, area, format.padding)
      const left = area.x + duck.x
      const top = area.y + duck.y
      expect(left).toBeGreaterThan(frame.x)
      expect(top).toBeGreaterThan(frame.y)
      expect(left + duck.width).toBeLessThan(frame.x + frame.width)
      expect(top + duck.height).toBeLessThan(frame.y + frame.height)
    }
  })

  it('a marca fica dentro da moldura, no canto inferior esquerdo', () => {
    for (const format of imageFormats) {
      const { frame, badge } = frameLayout(format)
      expect(badge.x).toBeGreaterThan(frame.x)
      expect(badge.x).toBeLessThan(frame.x + frame.width / 2)
      expect(badge.y + badge.iconSize).toBeLessThan(frame.y + frame.height)
      expect(badge.y).toBeGreaterThan(frame.y + frame.height / 2)
    }
  })

  it('reconhece fundo escuro e claro', () => {
    expect(isDarkColor('#0b0b14')).toBe(true)
    expect(isDarkColor('#fafaff')).toBe(false)
    expect(isDarkColor('')).toBe(true)
  })

  it('tem os estilos moderna e divertida', () => {
    expect(frameStyles).toEqual(['modern', 'fun'])
  })
})
