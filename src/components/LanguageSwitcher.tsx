// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { useTranslation } from 'react-i18next'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { languages, setLanguage, type Language } from '@/i18n'

const names: Record<Language, string> = { pt: 'Português', en: 'English', es: 'Español' }

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()

  return (
    <ToggleGroup
      type="single"
      value={i18n.resolvedLanguage}
      aria-label={t('common.language')}
      onValueChange={(next) => {
        if (languages.includes(next as Language)) void setLanguage(next as Language)
      }}
    >
      {languages.map((item) => (
        <ToggleGroupItem key={item} value={item} lang={item} aria-label={`${item.toUpperCase()}: ${names[item]}`}>
          {item.toUpperCase()}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
