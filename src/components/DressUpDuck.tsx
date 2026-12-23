import { useTranslation } from 'react-i18next'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { accessories, slots, type Slot } from '@/components/accessories'
import { AccessoryTile } from '@/components/AccessoryTile'
import { DressDuck } from '@/components/DressDuck'
import { SaveImage } from '@/components/SaveImage'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { duckColorIds, duckColors, type DuckColorId } from '@/lib/duckColors'
import { cn } from '@/lib/utils'

type View = 'chips' | 'images'

const viewKey = 'duck-view'

function readView(): View {
  try {
    return localStorage.getItem(viewKey) === 'chips' ? 'chips' : 'images'
  } catch {
    return 'images'
  }
}

const colorKey = 'duck-color'

function readColor(): DuckColorId {
  try {
    const saved = localStorage.getItem(colorKey)
    return duckColorIds.find((id) => id === saved) ?? 'yellow'
  } catch {
    return 'yellow'
  }
}

type Outfit = Partial<Record<Slot, string>>

const storageKey = 'duck-outfit'
const changeEvent = 'duck-outfit-change'

function subscribe(callback: () => void) {
  window.addEventListener(changeEvent, callback)
  return () => window.removeEventListener(changeEvent, callback)
}

function read() {
  try {
    return sessionStorage.getItem(storageKey) ?? ''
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

function save(outfit: Outfit) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(outfit))
  } catch {}
  window.dispatchEvent(new Event(changeEvent))
}

export function DressUpDuck() {
  const { t } = useTranslation()
  const raw = useSyncExternalStore(subscribe, read, () => '')
  const outfit = useMemo(() => parse(raw), [raw])
  const [hop, setHop] = useState(0)
  const [bubble, setBubble] = useState(false)
  const [tab, setTab] = useState<Slot>('head')
  const [view, setView] = useState<View>(readView)
  const [color, setColor] = useState<DuckColorId>(readColor)

  const changeView = (next: View) => {
    setView(next)
    try {
      localStorage.setItem(viewKey, next)
    } catch {}
  }

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey) === null) save(randomOutfit())
    } catch {}
  }, [])

  useEffect(() => {
    if (!bubble) return
    const timer = setTimeout(() => setBubble(false), 1_400)
    return () => clearTimeout(timer)
  }, [bubble])

  const change = (next: Outfit) => {
    save(next)
    setHop((count) => count + 1)
  }

  const toggle = (slot: Slot, id: string) => {
    const next = { ...outfit, [slot]: outfit[slot] === id ? undefined : id }
    change(next)
  }

  const changeColor = (next: DuckColorId) => {
    setColor(next)
    try {
      localStorage.setItem(colorKey, next)
    } catch {}
  }

  const surprise = () => {
    change(randomOutfit())
    changeColor(duckColorIds[Math.floor(Math.random() * duckColorIds.length)])
  }

  const duckBox = useRef<HTMLDivElement>(null)
  const getSvg = () => duckBox.current?.querySelector<SVGSVGElement>('svg[data-duck]') ?? null

  const worn = accessories.filter((item) => outfit[item.slot] === item.id)
  const label = (id: string) => t(`dress.items.${id}`)

  return (
    <div className="flex flex-col items-center gap-8">
      <div ref={duckBox} className="relative mx-auto">
        <button
          type="button"
          aria-label={t('dress.poke')}
          onClick={() => setBubble(true)}
          className="focus-visible:outline-primary relative block aspect-[76/100] w-52 cursor-pointer rounded-lg"
        >
          {bubble && <span className="duck-quack">{t('dress.quack')}</span>}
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
      </div>
      <ToggleGroup
        type="single"
        value={color}
        aria-label={t('dress.color')}
        onValueChange={(next) => next && changeColor(next as DuckColorId)}
        className="gap-2 border-0"
      >
        {duckColorIds.map((id) => (
          <ToggleGroupItem
            key={id}
            value={id}
            aria-label={t(`dress.colors.${id}`)}
            title={t(`dress.colors.${id}`)}
            style={{ background: duckColors[id].body, borderColor: duckColors[id].edge }}
            className="data-[state=on]:ring-primary data-[state=on]:ring-offset-card size-8 min-h-0 min-w-0 rounded-full border-2 data-[state=on]:ring-2 data-[state=on]:ring-offset-2 first:rounded-full last:rounded-full"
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
          onClick={() => change({})}
          disabled={!worn.length}
          className="hover:border-primary rounded-full border px-4 py-1.5 text-sm disabled:opacity-40"
        >
          {t('dress.clear')}
        </button>
        <SaveImage getSvg={getSvg} />
      </div>
      <div className="w-full min-w-0 space-y-4">
        <div>
          <p className="font-heading text-xl font-bold">{t('dress.title')}</p>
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
              id={`dress-tab-${slot}`}
              aria-selected={tab === slot}
              aria-controls="dress-panel"
              onClick={() => setTab(slot)}
              className={cn(
                '-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm transition-colors',
                tab === slot
                  ? 'border-primary text-foreground'
                  : 'text-muted-foreground hover:text-foreground border-transparent',
              )}
            >
              {t(`dress.${slot}`)}
              {outfit[slot] && <span aria-hidden className="bg-primary size-1.5 rounded-full" />}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id="dress-panel"
          aria-labelledby={`dress-tab-${tab}`}
          className={
            view === 'images' ? 'grid grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-2' : 'flex flex-wrap gap-2'
          }
        >
          {accessories
            .filter((item) => item.slot === tab)
            .map((item) =>
              view === 'images' ? (
                <AccessoryTile
                  key={item.id}
                  label={label(item.id)}
                  art={item.art}
                  pressed={outfit[tab] === item.id}
                  onClick={() => toggle(tab, item.id)}
                />
              ) : (
                <button
                  key={item.id}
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
              ),
            )}
        </div>
      </div>
    </div>
  )
}
