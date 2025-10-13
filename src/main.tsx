import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { appStarted } from './shared/router/init'
import { themeModel } from '@shared/lib/theme'
import { App } from './app/application'
import '@shared/styles/global.css'
import '@shared/lib/i18n'

// Initialize theme
themeModel.$theme.watch(theme => {
  const root = document.documentElement

  if (theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    root.classList.toggle('dark', prefersDark)
  } else {
    root.classList.toggle('dark', theme === 'dark')
  }
})

appStarted()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
