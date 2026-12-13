import {
  createContext,
  useContext,
  useState,
  useEffect,
  useLayoutEffect,
  type ReactNode,
} from 'react'
import { es } from '../i18n/es'
import { en } from '../i18n/en'
import { site } from '../config/site'
import type { Locale, Localized } from '../types'
type Theme = 'light' | 'dark'
const prefs = createContext<{
  theme: Theme
  toggle: () => void
  locale: Locale
  choose: (l: Locale) => void
} | null>(null)
function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* El estado de React sigue disponible. */
  }
}
const media = () => window.matchMedia?.('(prefers-color-scheme: dark)')
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [manual, setManual] = useState(() => read('theme'))
  const [system, setSystem] = useState(() => media()?.matches)
  const theme =
    manual === 'dark' || manual === 'light'
      ? manual
      : system === undefined
        ? site.theme
        : system
          ? 'dark'
          : 'light'
  const [locale, setLocale] = useState<Locale>(() => {
    const l = read('locale')
    return l === 'en' || l === 'es' ? l : site.initial
  })
  useEffect(() => {
    const m = media()
    const update = () => setSystem(m?.matches)
    m?.addEventListener('change', update)
    return () => m?.removeEventListener('change', update)
  }, [])
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  useLayoutEffect(() => {
    const t = { es, en }[locale]
    document.documentElement.lang = locale
    document.title = site.name + ' — ' + t.title
    for (const tag of document.querySelectorAll<HTMLMetaElement>(
      'meta[name=description],meta[property="og:description"],meta[property="og:title"],meta[property="og:locale"]',
    )) {
      tag.content =
        tag.getAttribute('property') === 'og:title'
          ? document.title
          : tag.getAttribute('property') === 'og:locale'
            ? locale === 'es'
              ? 'es_MX'
              : 'en_US'
            : t.description
    }
  }, [locale])
  return (
    <prefs.Provider
      value={{
        theme,
        locale,
        choose: (l) => {
          save('locale', l)
          setLocale(l)
        },
        toggle: () => {
          const next = theme === 'dark' ? 'light' : 'dark'
          save('theme', next)
          setManual(next)
        },
      }}
    >
      {children}
    </prefs.Provider>
  )
}
export function useTheme() {
  const value = useContext(prefs)
  if (!value) throw Error('ThemeProvider')
  return value
}
export function formatDate(iso: string, l: Locale) {
  return new Intl.DateTimeFormat(l === 'es' ? 'es-MX' : 'en-US', {
    year: 'numeric',
    month: iso.length >= 7 ? 'short' : undefined,
    day: iso.length === 10 ? 'numeric' : undefined,
    timeZone: 'UTC',
  }).format(new Date(iso))
}
export function useText() {
  const { locale } = useTheme()
  function translate(v: Localized) {
    const lang = v[locale] ? locale : locale === 'es' ? 'en' : 'es'
    if (lang !== locale && import.meta.env.DEV) console.warn('Falta traducción', locale, v)
    return { lang, text: v[lang] ?? '' }
  }
  return {
    locale,
    t: { en, es }[locale],
    translate,
    show: (v: Localized) => {
      const { lang, text } = translate(v)
      return lang === locale ? text : <span lang={lang}>{text}</span>
    },
    date: (iso: string) => formatDate(iso, locale),
  }
}
