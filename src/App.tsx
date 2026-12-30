// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { useTranslation } from 'react-i18next'
import { DressUpDuck } from '@/components/DressUpDuck'
import { Header } from '@/components/Header'
import { FooterDuck } from '@/components/FooterDuck'
import { Card } from '@/components/ui/card'
import { track } from '@/lib/analytics'

export default function App() {
  const { t, i18n } = useTranslation()

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 pt-12 pb-36">
        <h1 className="text-4xl sm:text-5xl">
          <span className="from-primary to-highlight bg-linear-to-r bg-clip-text text-transparent">
            {t('app.title')}
          </span>
        </h1>
        <p className="text-muted-foreground mt-4 max-w-xl text-lg">{t('app.tagline')}</p>
        <Card className="mx-auto mt-10 max-w-3xl">
          <DressUpDuck locale={i18n.language} onEvent={track} />
        </Card>
      </main>
      <footer className="bg-header text-muted-foreground fixed inset-x-0 bottom-0 z-20 border-t py-10 text-sm leading-tight backdrop-blur">
        <p className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-2 px-6">
          <span className="flex items-center gap-2">
            © {new Date().getFullYear()} Tatieli Ramos
            <FooterDuck width={18} height={18} className="duck-bob" />
          </span>
          <span aria-hidden>·</span>
          <span>
            {t('app.footer')}{' '}
            <a className="text-primary underline" href="https://www.tatielirb.com.br/">
              {t('app.portfolio')}
            </a>
          </span>
        </p>
      </footer>
    </>
  )
}
