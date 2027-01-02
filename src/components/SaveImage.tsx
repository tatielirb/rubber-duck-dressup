// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { Popover } from 'radix-ui'
import { useState } from 'react'
import { imageFormats, saveDuckImage, type ImageFormat } from '@/lib/exportImage'
import type { DuckEventHandler } from '@/components/DressUpDuck'
import { useDuckText } from '@/lib/text'

export function SaveImage({
  getSvg,
  container,
  onEvent,
}: {
  getSvg: () => SVGSVGElement | null
  /** Onde o menu é desenhado. Precisa estar dentro do componente para herdar as cores do tema. */
  container?: HTMLElement | null
  onEvent?: DuckEventHandler
}) {
  const t = useDuckText()
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)

  const save = async (format: ImageFormat) => {
    const svg = getSvg()
    if (!svg) return
    setFailed(false)
    try {
      await saveDuckImage(svg, format)
      setOpen(false)
      onEvent?.('image_saved', { format: format.id })
    } catch {
      setFailed(true)
      onEvent?.('image_save_failed', { format: format.id })
    }
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button type="button" className="hover:border-primary rounded-full border px-4 py-1.5 text-sm">
          {t('dress.save.button')}
        </button>
      </Popover.Trigger>
      <Popover.Portal container={container}>
        <Popover.Content
          aria-label={t('dress.save.button')}
          align="start"
          sideOffset={8}
          className="bg-card z-50 w-72 max-w-[calc(100vw-2rem)] rounded-lg border p-2 shadow-lg"
        >
          <p className="text-muted-foreground px-3 py-2 text-xs">{t('dress.save.hint')}</p>
          <ul className="grid gap-1">
            {imageFormats.map((format) => (
              <li key={format.id}>
                <button
                  type="button"
                  onClick={() => save(format)}
                  className="hover:bg-alt focus-visible:outline-primary flex w-full cursor-pointer flex-col items-start rounded-md px-3 py-2 text-left focus-visible:outline-2"
                >
                  <span className="text-sm font-semibold">{t(`dress.save.formats.${format.id}.name`)}</span>
                  <span className="text-muted-foreground text-xs">
                    {t(`dress.save.formats.${format.id}.detail`)} · {format.width}×{format.height}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {failed && (
            <p role="alert" className="text-foreground px-3 py-2 text-xs">
              {t('dress.save.error')}
            </p>
          )}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
