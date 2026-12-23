// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { useTranslation } from 'react-i18next'
import { DuckIcon } from '@/components/DuckIcon'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { t } = useTranslation()
  const { theme, setTheme } = useTheme()
  const icon = 'col-start-1 row-start-1 motion-safe:transition-all motion-safe:duration-500'

  return (
    <Button
      variant="control"
      size="icon"
      aria-label={t('common.toggleTheme')}
      title={t('common.toggleTheme')}
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    >
      <span className="grid" aria-hidden>
        <DuckIcon
          sleeping
          width={20}
          height={20}
          className={cn(icon, 'light:-rotate-90 light:scale-0 light:opacity-0')}
        />
        <DuckIcon
          width={20}
          height={20}
          className={cn(icon, 'light:rotate-0 light:scale-100 light:opacity-100 rotate-90 scale-0 opacity-0')}
        />
      </span>
    </Button>
  )
}
