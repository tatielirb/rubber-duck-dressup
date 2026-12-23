// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { dress as en } from '@/locales/en.json'
import { dress as es } from '@/locales/es.json'
import { dress as pt } from '@/locales/pt.json'

export type DuckLocale = 'pt' | 'en' | 'es'

const messages = { pt, en, es }

/** Aceita 'pt', 'pt-BR', 'en-US' etc. Qualquer outro idioma cai no inglês. */
export function resolveLocale(locale: string | undefined): DuckLocale {
  const short = (locale ?? '').slice(0, 2).toLowerCase()
  return short === 'pt' || short === 'es' ? short : 'en'
}

type Tree = { [key: string]: string | Tree }

function lookup(tree: Tree, path: string[]): string | undefined {
  let node: string | Tree | undefined = tree
  for (const part of path) {
    if (typeof node !== 'object') return undefined
    node = node[part]
  }
  return typeof node === 'string' ? node : undefined
}

/** Cria a função de tradução. As chaves começam em `dress.` (ex.: `dress.title`). */
export function createText(locale: DuckLocale) {
  const tree = { dress: messages[locale] } as unknown as Tree
  const fallback = { dress: messages.en } as unknown as Tree
  return (key: string) => lookup(tree, key.split('.')) ?? lookup(fallback, key.split('.')) ?? key
}

type Text = ReturnType<typeof createText>

const TextContext = createContext<Text>(createText('en'))

export function DuckTextProvider({ locale, children }: { locale?: string; children: ReactNode }) {
  const text = useMemo(() => createText(resolveLocale(locale)), [locale])
  return <TextContext.Provider value={text}>{children}</TextContext.Provider>
}

export function useDuckText() {
  return useContext(TextContext)
}
