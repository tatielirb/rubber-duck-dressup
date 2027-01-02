// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Mostra só o item, sem o patinho. O desenho nasce nas coordenadas do patinho, então
// o enquadramento é calculado pelo tamanho de cada item.
export function AccessoryTile({
  label,
  art,
  pressed,
  className,
  ...props
}: ComponentProps<'button'> & {
  label: string
  art: ReactNode
  pressed: boolean
}) {
  const svg = useRef<SVGSVGElement>(null)
  const group = useRef<SVGGElement>(null)

  useLayoutEffect(() => {
    // jsdom não implementa getBBox: nos testes fica o enquadramento padrão.
    const box = group.current?.getBBox?.()
    if (!svg.current || !box || !box.width || !box.height) return
    const size = Math.max(box.width, box.height) + 4
    const x = box.x + box.width / 2 - size / 2
    const y = box.y + box.height / 2 - size / 2
    svg.current.setAttribute('viewBox', `${x.toFixed(2)} ${y.toFixed(2)} ${size.toFixed(2)} ${size.toFixed(2)}`)
  }, [])

  return (
    <button
      {...props}
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      className={cn(
        'flex aspect-square cursor-pointer items-center justify-center rounded-lg border-2 border-[#d99a00] bg-[#7f8cc4] p-1.5 transition-[filter,box-shadow]',
        pressed ? 'ring-primary ring-offset-card ring-2 ring-offset-2' : 'hover:brightness-110',
        className,
      )}
    >
      <svg ref={svg} viewBox="-8 -8 66 66" aria-hidden className="item-bare size-full overflow-hidden!">
        <g ref={group}>{art}</g>
      </svg>
    </button>
  )
}
