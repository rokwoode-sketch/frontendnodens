import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { basenameFor, langFromPath } from './i18n/locale.js'

const dictionaries = {
  en: () => import('./i18n/en.js'),
  fr: () => import('./i18n/fr.js'),
  ar: () => import('./i18n/ar.js'),
  es: () => import('./i18n/es.js'),
}

const lang = langFromPath(window.location.pathname)

dictionaries[lang]().then(({ default: t }) => {
  const root = document.getElementById('root')
  const app = (
    <StrictMode>
      <App lang={lang} t={t} Router={BrowserRouter} routerProps={{ basename: basenameFor(lang) || '/' }} />
    </StrictMode>
  )
  // Built pages already contain their HTML; the dev server starts empty.
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
})
