// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { useTranslation } from 'react-i18next'
import { DuckIcon } from '@/components/DuckIcon'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ThemeToggle } from '@/components/ThemeToggle'

export function Header() {
  const { t } = useTranslation()

  return (
    <header className="bg-header sticky top-0 z-20 border-b backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <p className="font-heading flex items-center gap-2 text-lg font-bold">
          <DuckIcon width={26} height={26} className="text-primary" />
          {t('app.title')}
        </p>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <a
            href="https://www.npmjs.com/package/@tatielirb/rubber-duck-dressup"
            target="_blank"
            rel="noreferrer"
            aria-label={t('common.npmPackage', { version: __PACKAGE_VERSION__ })}
            className="hover:border-primary rounded-full border px-2 py-1 font-mono text-xs whitespace-nowrap sm:px-3 sm:text-sm"
          >
            npm v{__PACKAGE_VERSION__}
          </a>
          <a
            href="https://github.com/tatielirb/rubber-duck-dressup"
            target="_blank"
            rel="noreferrer"
            aria-label={t('common.githubRepo')}
            className="hover:border-primary rounded-full border px-2 py-1 font-mono text-xs whitespace-nowrap sm:px-3 sm:text-sm"
          >
            GitHub
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
