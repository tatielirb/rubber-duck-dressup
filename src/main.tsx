// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'
import { isBirthday } from '@/lib/birthday'
import '@/i18n'
import './index.css'

if (isBirthday(new Date())) document.documentElement.dataset.birthday = ''

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
