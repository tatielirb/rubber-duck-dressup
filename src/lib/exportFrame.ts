// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
type Size = { width: number; height: number }
type Rect = { x: number; y: number; width: number; height: number }

export function frameLayout({ width, height }: Size) {
  const side = Math.min(width, height)
  const margin = side * 0.045
  const frame: Rect = { x: margin, y: margin, width: width - margin * 2, height: height - margin * 2 }
  const inset = side * 0.05
  const area: Rect = {
    x: frame.x + inset,
    y: frame.y + inset,
    width: frame.width - inset * 2,
    height: frame.height - inset * 2,
  }
  const iconSize = side * 0.0475
  const badge = {
    x: frame.x + side * 0.045,
    y: frame.y + frame.height - side * 0.045 - iconSize,
    iconSize,
    fontSize: side * 0.0218,
    gap: side * 0.0125,
  }
  return { side, frame, area, radius: side * 0.05, strokeWidth: Math.max(2, side * 0.004), badge }
}

export type FrameLayout = ReturnType<typeof frameLayout>

export const frameStyles = ['modern', 'fun'] as const
export type FrameStyle = (typeof frameStyles)[number]

export type FrameTheme = {
  dark: boolean
  primary: string
  highlight: string
  foreground: string
  font: string
}

export function isDarkColor(color: string) {
  const hex = color.trim().replace('#', '')
  const full = hex.length === 3 ? [...hex].map((char) => char + char).join('') : hex
  if (!/^[0-9a-f]{6}$/i.test(full)) return true
  const [r, g, b] = [0, 2, 4].map((start) => parseInt(full.slice(start, start + 2), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.5
}

const purple = { dark: '124, 92, 240', light: '176, 140, 255' }
const blue = { dark: '93, 140, 255', light: '125, 176, 255' }

function drawBlob(
  context: CanvasRenderingContext2D,
  layout: FrameLayout,
  corner: 'top-left' | 'bottom-right',
  rgb: string,
  dark: boolean,
) {
  const { frame, side } = layout
  const sign = corner === 'top-left' ? 1 : -1
  const originX = corner === 'top-left' ? frame.x : frame.x + frame.width
  const originY = corner === 'top-left' ? frame.y : frame.y + frame.height
  const reachX = side * 0.5 * sign
  const reachY = side * 0.3 * sign

  context.beginPath()
  context.moveTo(originX, originY)
  context.lineTo(originX + reachX, originY)
  context.bezierCurveTo(
    originX + reachX * 0.65,
    originY + reachY * 0.15,
    originX + reachX * 0.18,
    originY + reachY * 0.4,
    originX,
    originY + reachY,
  )
  context.closePath()

  const gradient = context.createLinearGradient(originX, originY, originX + reachX, originY + reachY)
  gradient.addColorStop(0, `rgba(${rgb}, ${dark ? 0.8 : 0.6})`)
  gradient.addColorStop(1, `rgba(${rgb}, ${dark ? 0.2 : 0.12})`)
  context.fillStyle = gradient
  context.fill()
}

function drawDuckMark(context: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  const scale = size / 64
  context.save()
  context.translate(x, y)
  context.scale(scale, scale)
  context.strokeStyle = color
  context.fillStyle = color
  context.lineWidth = 3.2
  context.lineCap = 'round'
  context.lineJoin = 'round'

  const body = new Path2D(
    'M13 33C8 38 6 46 11 52C16 59 26 60 35 60C51 60 61 51 61 39C61 34 59 32 56 34C52 38 45 38 39 34Z',
  )
  const cutout = new Path2D()
  cutout.rect(-10, -10, 90, 90)
  cutout.arc(25, 21, 16, 0, Math.PI * 2)
  context.save()
  context.clip(cutout, 'evenodd')
  context.stroke(body)
  context.restore()

  const head = new Path2D()
  head.arc(25, 21, 16, 0, Math.PI * 2)
  context.stroke(head)
  context.stroke(new Path2D('M13 22C8 23 3 22 2 24C1 29 7 33 12 32C16 31 18 28 17 25C16 23 15 22 13 22Z'))
  context.stroke(new Path2D('M30 47Q38 53 47 46'))
  const eye = new Path2D()
  eye.arc(22, 17, 2.6, 0, Math.PI * 2)
  context.fill(eye)
  context.restore()
}

function drawBorder(
  context: CanvasRenderingContext2D,
  { frame, radius }: FrameLayout,
  stroke: string | CanvasGradient,
  width: number,
) {
  context.strokeStyle = stroke
  context.lineWidth = width
  context.beginPath()
  context.roundRect(frame.x, frame.y, frame.width, frame.height, radius)
  context.stroke()
}

function drawBadge(context: CanvasRenderingContext2D, { badge }: FrameLayout, theme: FrameTheme) {
  drawDuckMark(context, badge.x, badge.y, badge.iconSize, theme.highlight)
  context.fillStyle = theme.foreground
  context.font = `700 ${badge.fontSize}px ${theme.font}`
  context.textBaseline = 'alphabetic'
  const textX = badge.x + badge.iconSize + badge.gap
  const middle = badge.y + badge.iconSize / 2
  context.fillText('Rubber Duck', textX, middle - badge.fontSize * 0.1)
  context.fillText('Dress-Up', textX, middle + badge.fontSize * 1.0)
}

function drawModernFrame(context: CanvasRenderingContext2D, layout: FrameLayout, theme: FrameTheme) {
  const { frame, radius, strokeWidth } = layout
  const mode = theme.dark ? 'dark' : 'light'

  context.save()
  context.beginPath()
  context.roundRect(frame.x, frame.y, frame.width, frame.height, radius)
  context.clip()
  drawBlob(context, layout, 'top-left', purple[mode], theme.dark)
  drawBlob(context, layout, 'bottom-right', theme.dark ? purple.dark : blue.light, theme.dark)
  context.restore()

  const border = context.createLinearGradient(frame.x, frame.y, frame.x + frame.width, frame.y + frame.height)
  border.addColorStop(0, theme.primary)
  border.addColorStop(1, theme.highlight)
  drawBorder(context, layout, border, strokeWidth)
}

function drawFunFrame(context: CanvasRenderingContext2D, layout: FrameLayout, theme: FrameTheme) {
  const { frame, radius, side, strokeWidth } = layout

  context.save()
  context.beginPath()
  context.roundRect(frame.x, frame.y, frame.width, frame.height, radius)
  context.clip()
  context.strokeStyle = theme.highlight
  context.globalAlpha = 0.7
  context.lineWidth = Math.max(2, side * 0.003)
  context.lineCap = 'round'
  context.setLineDash([side * 0.012, side * 0.014])
  const right = frame.x + frame.width
  const bottom = frame.y + frame.height
  context.beginPath()
  context.moveTo(frame.x, frame.y + side * 0.17)
  context.quadraticCurveTo(frame.x + side * 0.3, frame.y + side * 0.17, frame.x + side * 0.3, frame.y)
  context.moveTo(right, bottom - side * 0.17)
  context.quadraticCurveTo(right - side * 0.3, bottom - side * 0.17, right - side * 0.3, bottom)
  context.stroke()
  context.restore()

  drawBorder(context, layout, theme.highlight, strokeWidth * 1.8)
}

export function drawFrame(
  context: CanvasRenderingContext2D,
  layout: FrameLayout,
  theme: FrameTheme,
  style: FrameStyle,
) {
  if (style === 'fun') drawFunFrame(context, layout, theme)
  else drawModernFrame(context, layout, theme)
  drawBadge(context, layout, theme)
}
