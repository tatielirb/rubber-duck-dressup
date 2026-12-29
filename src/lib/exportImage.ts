// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { drawFrame, frameLayout, isDarkColor, type FrameStyle } from './exportFrame'

export type FormatId = 'avatar' | 'feed' | 'story' | 'wide'

export type ImageFormat = {
  id: FormatId
  width: number
  height: number
  /** Fração do menor lado deixada como margem em volta do patinho. */
  padding: number
}

export const imageFormats: ImageFormat[] = [
  { id: 'avatar', width: 1024, height: 1024, padding: 0.06 },
  { id: 'feed', width: 1080, height: 1350, padding: 0.06 },
  { id: 'story', width: 1080, height: 1920, padding: 0.06 },
  { id: 'wide', width: 1200, height: 630, padding: 0.05 },
]

/**
 * Área do desenho. Alguns acessórios passam da moldura do patinho: o guarda-chuva sobe até y = -30, o notebook vai até
 * x = -7 e o skate desce até y = 67. Esta área cobre todos os 57 com uma folga pequena.
 */
export const exportViewBox = { x: -10, y: -34, width: 76, height: 104 }

type Size = { width: number; height: number }

/** Maior retângulo com a proporção de `box` que cabe no destino, centralizado e com margem. */
export function fitRect(box: Size, target: Size, padding: number) {
  const scale = Math.min(
    (target.width * (1 - 2 * padding)) / box.width,
    (target.height * (1 - 2 * padding)) / box.height,
  )
  const width = box.width * scale
  const height = box.height * scale
  return { x: (target.width - width) / 2, y: (target.height - height) / 2, width, height }
}

const svgNamespace = 'http://www.w3.org/2000/svg'

/**
 * O contorno claro dos acessórios no patinho preto vem de CSS (`filter`), que não entra no SVG exportado.
 * Aqui ele vira um filtro do próprio SVG, que funciona em qualquer navegador.
 */
function addRim(clone: SVGSVGElement) {
  const defs = document.createElementNS(svgNamespace, 'defs')
  defs.innerHTML =
    '<filter id="duck-rim" x="-10%" y="-10%" width="120%" height="120%">' +
    '<feDropShadow in="SourceGraphic" result="a" dx="0" dy="0" stdDeviation="0.25" flood-color="#fff" />' +
    '<feDropShadow in="a" dx="0" dy="0" stdDeviation="0.25" flood-color="#fff" />' +
    '</filter>'
  clone.prepend(defs)
  clone.querySelectorAll('[data-accessory]').forEach((node) => node.setAttribute('filter', 'url(#duck-rim)'))
}

/** Copia para o clone o que o CSS da página esconde (como o chapéu de aniversário fora do dia). */
function copyHidden(source: SVGSVGElement, clone: SVGSVGElement) {
  const from = [source, ...source.querySelectorAll('*')]
  const to = [clone, ...clone.querySelectorAll('*')]
  from.forEach((node, index) => {
    if (getComputedStyle(node).display === 'none') (to[index] as SVGElement).style.display = 'none'
  })
}

export const defaultFrameStyle: FrameStyle = 'fun'

export async function renderDuckPng(
  svg: SVGSVGElement,
  format: ImageFormat,
  frameStyle: FrameStyle = defaultFrameStyle,
): Promise<Blob> {
  const layout = frameLayout(format)
  const fitted = fitRect(exportViewBox, layout.area, format.padding)
  const rect = { ...fitted, x: fitted.x + layout.area.x, y: fitted.y + layout.area.y }
  const clone = svg.cloneNode(true) as SVGSVGElement
  copyHidden(svg, clone)
  if (svg.hasAttribute('data-dark-body')) addRim(clone)

  clone.removeAttribute('class')
  clone.setAttribute('xmlns', svgNamespace)
  clone.setAttribute(
    'viewBox',
    `${exportViewBox.x} ${exportViewBox.y} ${exportViewBox.width} ${exportViewBox.height}`,
  )
  clone.setAttribute('width', String(Math.round(rect.width)))
  clone.setAttribute('height', String(Math.round(rect.height)))

  const image = new Image()
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`
  await image.decode()

  const canvas = document.createElement('canvas')
  canvas.width = format.width
  canvas.height = format.height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('canvas indisponível')

  // O fundo acompanha o tema que a pessoa está vendo (escuro ou claro).
  const themeRoot = svg.closest('.rdd') ?? document.documentElement
  const token = (name: string, fallback: string) =>
    getComputedStyle(themeRoot).getPropertyValue(name).trim() || fallback
  const background = token('--background', '#0b0b14')
  context.fillStyle = background
  context.fillRect(0, 0, canvas.width, canvas.height)

  const font = token('--duck-heading-font', 'system-ui, sans-serif')
  await document.fonts?.load(`700 ${layout.badge.fontSize}px ${font}`).catch(() => [])
  const theme = {
    dark: isDarkColor(background),
    primary: token('--primary', '#7db0ff'),
    highlight: token('--highlight', '#bca4ff'),
    foreground: token('--foreground', '#f2f2fa'),
    font,
  }
  drawFrame(context, layout, theme, frameStyle)
  context.drawImage(image, rect.x, rect.y, rect.width, rect.height)

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('falha ao gerar o PNG'))), 'image/png')
  })
}

export async function saveDuckImage(svg: SVGSVGElement, format: ImageFormat) {
  const blob = await renderDuckPng(svg, format)
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `rubber-duck-${format.id}.png`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1_000)
}
