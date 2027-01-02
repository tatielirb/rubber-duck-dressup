// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { Toolbar } from 'radix-ui'
import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { accessories, slots, type Slot } from '@/components/accessories'
import { AccessoryTile } from '@/components/AccessoryTile'
import { DressDuck } from '@/components/DressDuck'
import { SaveImage } from '@/components/SaveImage'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { duckColorIds, duckColors, type DuckColorId } from '@/lib/duckColors'
import { DuckTextProvider, useDuckText } from '@/lib/text'
import { cn } from '@/lib/utils'

export type DuckEventName =
  | 'accessory_selected'
  | 'color_changed'
  | 'surprise_clicked'
  | 'outfit_cleared'
  | 'duck_poked'
  | 'image_saved'
  | 'image_save_failed'

export type DuckEventHandler = (event: DuckEventName, data?: Record<string, string>) => void

type View = 'chips' | 'images'

function tabAfter(current: Slot, key: string): Slot | undefined {
  const index = slots.indexOf(current)
  const targets: Record<string, Slot> = {
    ArrowRight: slots[(index + 1) % slots.length],
    ArrowLeft: slots[(index - 1 + slots.length) % slots.length],
    Home: slots[0],
    End: slots[slots.length - 1],
  }
  return targets[key]
}

/** Chaves do navegador. O prefixo evita colisão com o site que usar o componente. */
function keysFor(prefix: string) {
  return {
    view: `${prefix}-view`,
    color: `${prefix}-color`,
    outfit: `${prefix}-outfit`,
    event: `${prefix}-outfit-change`,
    prefsEvent: `${prefix}-preferences-change`,
  }
}

type Keys = ReturnType<typeof keysFor>

const memory = new Map<string, string>()

function readStored(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return memory.get(key) ?? null
  }
}

function writeStored(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    memory.set(key, value)
  }
}

function readView(keys: Keys): View {
  return readStored(keys.view) === 'chips' ? 'chips' : 'images'
}

function readColor(keys: Keys): DuckColorId {
  const saved = readStored(keys.color)
  return duckColorIds.find((id) => id === saved) ?? 'yellow'
}

type Outfit = Partial<Record<Slot, string>>

function read(keys: Keys) {
  try {
    return sessionStorage.getItem(keys.outfit) ?? ''
  } catch {
    return ''
  }
}

function randomOutfit(): Outfit {
  const pick = (slot: Slot) => {
    const options = accessories.filter((item) => item.slot === slot)
    return options[Math.floor(Math.random() * options.length)].id
  }
  const outfit: Outfit = Object.fromEntries(slots.filter(() => Math.random() < 0.6).map((slot) => [slot, pick(slot)]))
  if (!Object.keys(outfit).length) {
    const slot = slots[Math.floor(Math.random() * slots.length)]
    outfit[slot] = pick(slot)
  }
  return outfit
}

function parse(raw: string): Outfit {
  try {
    const saved = JSON.parse(raw || '{}') as Outfit
    return Object.fromEntries(
      slots.flatMap((slot) =>
        accessories.some((item) => item.slot === slot && item.id === saved[slot]) ? [[slot, saved[slot]]] : [],
      ),
    )
  } catch {
    return {}
  }
}

function save(keys: Keys, outfit: Outfit) {
  try {
    sessionStorage.setItem(keys.outfit, JSON.stringify(outfit))
  } catch {}
  window.dispatchEvent(new Event(keys.event))
}

export type DressUpDuckProps = {
  /** Idioma dos textos: `pt`, `en` ou `es` (aceita também `pt-BR`, `en-US`...). Outros caem no inglês. */
  locale?: string
  /** Prefixo das chaves guardadas no navegador. Padrão: `duck`. */
  storagePrefix?: string
  className?: string
  /** Chamado a cada ação da pessoa, para quem quiser medir o uso. O pacote não envia nada por conta própria. */
  onEvent?: DuckEventHandler
}

export function DressUpDuck({ locale, storagePrefix = 'duck', className, onEvent }: DressUpDuckProps) {
  return (
    <DuckTextProvider locale={locale}>
      <DressUpDuckContent storagePrefix={storagePrefix} className={className} onEvent={onEvent} />
    </DuckTextProvider>
  )
}

function DressUpDuckContent({
  storagePrefix,
  className,
  onEvent,
}: {
  storagePrefix: string
  className?: string
  onEvent?: DuckEventHandler
}) {
  const t = useDuckText()
  const uid = useId()
  const keys = useMemo(() => keysFor(storagePrefix), [storagePrefix])
  const [root, setRoot] = useState<HTMLDivElement | null>(null)
  const subscribe = useCallback(
    (callback: () => void) => {
      window.addEventListener(keys.event, callback)
      return () => window.removeEventListener(keys.event, callback)
    },
    [keys],
  )
  const readOutfit = useCallback(() => read(keys), [keys])
  const raw = useSyncExternalStore(subscribe, readOutfit, () => '')
  const outfit = useMemo(() => parse(raw), [raw])
  const [hop, setHop] = useState(0)
  const [bubble, setBubble] = useState(false)
  const [tab, setTab] = useState<Slot>('head')
  const subscribePreferences = useCallback(
    (callback: () => void) => {
      window.addEventListener(keys.prefsEvent, callback)
      window.addEventListener('storage', callback)
      return () => {
        window.removeEventListener(keys.prefsEvent, callback)
        window.removeEventListener('storage', callback)
      }
    },
    [keys],
  )
  // O servidor não tem localStorage: o snapshot do servidor é o padrão e a preferência salva entra após a hidratação.
  const view = useSyncExternalStore(subscribePreferences, () => readView(keys), (): View => 'images')
  const color = useSyncExternalStore(subscribePreferences, () => readColor(keys), (): DuckColorId => 'yellow')

  const savePreference = (key: string, value: string) => {
    writeStored(key, value)
    window.dispatchEvent(new Event(keys.prefsEvent))
  }

  const changeView = (next: View) => savePreference(keys.view, next)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(keys.outfit) === null) save(keys, randomOutfit())
    } catch {}
  }, [keys])

  useEffect(() => {
    if (!bubble) return
    const timer = setTimeout(() => setBubble(false), 1_400)
    return () => clearTimeout(timer)
  }, [bubble])

  const change = (next: Outfit) => {
    save(keys, next)
    setHop((count) => count + 1)
  }

  const toggle = (slot: Slot, id: string) => {
    const next = { ...outfit, [slot]: outfit[slot] === id ? undefined : id }
    change(next)
    if (next[slot]) onEvent?.('accessory_selected', { accessory: id, slot })
  }

  const changeColor = (next: DuckColorId) => savePreference(keys.color, next)

  const surprise = () => {
    onEvent?.('surprise_clicked')
    change(randomOutfit())
    changeColor(duckColorIds[Math.floor(Math.random() * duckColorIds.length)])
  }

  const duckBox = useRef<HTMLDivElement>(null)
  const getSvg = () => duckBox.current?.querySelector<SVGSVGElement>('svg[data-duck]') ?? null

  const worn = accessories.filter((item) => outfit[item.slot] === item.id)
  const label = (id: string) => t(`dress.items.${id}`)

  return (
    <div ref={setRoot} className={cn('rdd', className)}>
      <div className="flex flex-col items-center gap-8">
        <div ref={duckBox} className="relative mx-auto">
          <button
            type="button"
            aria-label={t('dress.poke')}
            onClick={() => {
              setBubble(true)
              onEvent?.('duck_poked')
            }}
            className="focus-visible:outline-primary relative block aspect-[76/100] w-52 cursor-pointer rounded-lg"
          >
            <span
              key={hop}
              data-dressed={outfit.head ? '' : undefined}
              className={cn('block size-full', hop > 0 && 'duck-hop')}
            >
              <DressDuck
                colors={duckColors[color]}
                className="size-full overflow-visible"
                behind={worn
                  .filter((item) => item.behind)
                  .map((item) => (
                    <g key={item.id} data-accessory={item.id}>
                      {item.art}
                    </g>
                  ))}
              >
                {worn
                  .filter((item) => !item.behind)
                  .map((item) => (
                    <g key={item.id} data-accessory={item.id}>
                      {item.art}
                    </g>
                  ))}
              </DressDuck>
            </span>
          </button>
          <span role="status">{bubble && <span className="duck-quack">{t('dress.quack')}</span>}</span>
        </div>
        <ToggleGroup
          type="single"
          value={color}
          aria-label={t('dress.color')}
          onValueChange={(next) => {
            if (!next) return
            changeColor(next as DuckColorId)
            onEvent?.('color_changed', { color: next })
          }}
          className="gap-2 border-0"
        >
          {duckColorIds.map((id) => (
            <ToggleGroupItem
              key={id}
              value={id}
              aria-label={t(`dress.colors.${id}`)}
              title={t(`dress.colors.${id}`)}
              style={{ background: duckColors[id].body, borderColor: duckColors[id].edge }}
              className="data-[state=on]:ring-primary data-[state=on]:ring-offset-card size-6 min-h-0 min-w-0 rounded-full border-2 data-[state=on]:ring-2 data-[state=on]:ring-offset-2 first:rounded-full last:rounded-full"
            />
          ))}
        </ToggleGroup>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={surprise}
            className="hover:border-primary rounded-full border px-4 py-1.5 text-sm"
          >
            {t('dress.surprise')}
          </button>
          <button
            type="button"
            onClick={() => {
              if (!worn.length) return
              change({})
              onEvent?.('outfit_cleared')
            }}
            aria-disabled={!worn.length}
            className="hover:border-primary rounded-full border px-4 py-1.5 text-sm aria-disabled:opacity-40"
          >
            {t('dress.clear')}
          </button>
          <SaveImage getSvg={getSvg} container={root} onEvent={onEvent} />
        </div>
        <div className="w-full min-w-0 space-y-4">
          <div>
            <h2 className="rdd-heading text-xl font-bold">{t('dress.title')}</h2>
            <p className="text-muted-foreground text-sm">{t('dress.hint')}</p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground text-sm">{t('dress.view')}</span>
            <ToggleGroup
              type="single"
              value={view}
              aria-label={t('dress.view')}
              onValueChange={(next) => next && changeView(next as View)}
            >
              <ToggleGroupItem value="chips" className="px-3">
                {t('dress.viewChips')}
              </ToggleGroupItem>
              <ToggleGroupItem value="images" className="px-3">
                {t('dress.viewImages')}
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div role="tablist" aria-label={t('dress.title')} className="flex flex-wrap gap-1 border-b">
            {slots.map((slot) => (
              <button
                key={slot}
                type="button"
                role="tab"
                id={`${uid}-tab-${slot}`}
                aria-selected={tab === slot}
                aria-controls={`${uid}-panel`}
                tabIndex={tab === slot ? 0 : -1}
                onClick={() => setTab(slot)}
                onKeyDown={(event) => {
                  const next = tabAfter(slot, event.key)
                  if (!next) return
                  event.preventDefault()
                  setTab(next)
                  document.getElementById(`${uid}-tab-${next}`)?.focus()
                }}
                className={cn(
                  '-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm transition-colors',
                  tab === slot
                    ? 'border-primary text-foreground'
                    : 'text-muted-foreground hover:text-foreground border-transparent',
                )}
              >
                {t(`dress.${slot}`)}
                {outfit[slot] && (
                  <>
                    <span aria-hidden className="bg-primary size-1.5 rounded-full" />
                    <span className="sr-only">
                      , {t('dress.wearing')} {label(outfit[slot])}
                    </span>
                  </>
                )}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${tab}`}>
            <Toolbar.Root
              key={tab}
              aria-label={t(`dress.${tab}`)}
              className={
                view === 'images' ? 'grid grid-cols-[repeat(auto-fill,minmax(48px,1fr))] gap-2' : 'flex flex-wrap gap-2'
              }
            >
              {accessories
                .filter((item) => item.slot === tab)
                .map((item) =>
                  view === 'images' ? (
                    <Toolbar.Button key={item.id} asChild>
                      <AccessoryTile
                        label={label(item.id)}
                        art={item.art}
                        pressed={outfit[tab] === item.id}
                        onClick={() => toggle(tab, item.id)}
                      />
                    </Toolbar.Button>
                  ) : (
                    <Toolbar.Button key={item.id} asChild>
                      <button
                        type="button"
                        aria-pressed={outfit[tab] === item.id}
                        onClick={() => toggle(tab, item.id)}
                        className={cn(
                          'rounded-full border px-3 py-1 text-sm transition-colors',
                          outfit[tab] === item.id
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'hover:border-primary',
                        )}
                      >
                        {label(item.id)}
                      </button>
                    </Toolbar.Button>
                  ),
                )}
            </Toolbar.Root>
          </div>
        </div>
      </div>
    </div>
  )
}
