// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '@/locales/en.json'
import es from '@/locales/es.json'
import pt from '@/locales/pt.json'

export const languages = ['pt', 'en', 'es'] as const
export type Language = (typeof languages)[number]

const storageKey = 'lang'
const isLanguage = (value: unknown): value is Language => languages.includes(value as Language)

function detect(): Language {
  try {
    const saved = localStorage.getItem(storageKey)
    if (isLanguage(saved)) return saved
  } catch {}
  const browser = navigator.language.slice(0, 2)
  return isLanguage(browser) ? browser : 'pt'
}

export function setLanguage(language: Language) {
  try {
    localStorage.setItem(storageKey, language)
  } catch {}
  return i18n.changeLanguage(language)
}

void i18n.use(initReactI18next).init({
  resources: { pt: { translation: pt }, en: { translation: en }, es: { translation: es } },
  lng: detect(),
  fallbackLng: 'pt',
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
})
document.documentElement.lang = i18n.language

export default i18n
