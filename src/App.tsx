// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { useTranslation } from 'react-i18next'
import { DressUpDuck } from '@/components/DressUpDuck'
import { Header } from '@/components/Header'
import { Card } from '@/components/ui/card'

export default function App() {
  const { t, i18n } = useTranslation()

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl sm:text-5xl">
          <span className="from-primary to-highlight bg-linear-to-r bg-clip-text text-transparent">
            {t('app.title')}
          </span>
        </h1>
        <p className="text-muted-foreground mt-4 max-w-xl text-lg">{t('app.tagline')}</p>
        <Card className="mx-auto mt-10 max-w-3xl">
          <DressUpDuck locale={i18n.language} />
        </Card>
      </main>
      <footer className="text-muted-foreground border-t py-8 text-center text-sm">
        <p>
          {t('app.footer')}{' '}
          <a className="text-primary underline" href="https://www.tatielirb.com.br/">
            {t('app.portfolio')}
          </a>
        </p>
      </footer>
    </>
  )
}
