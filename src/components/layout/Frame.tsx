import { useRef, useState } from 'react'
import { ArrowUp, Menu, Moon, Sun, X } from 'lucide-react'
import { site } from '../../config/site'
import { contact } from '../../config/contact'
import { useTheme, useText } from '../../context/preferences'
import { useNavigation, visible } from '../../hooks/navigation'
const home = () => '#' + visible[0]?.id
export function Header() {
  const { locale, choose, theme, toggle } = useTheme()
  const { t } = useText()
  const active = useNavigation()
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          menu.current?.focus()
        }
      }}
    >
      <a href="#main" className="skip">
        {t.skip}
      </a>
      <div className="wrap bar">
        <a
          className="brand"
          href={home()}
          aria-label={site.monogram + '. · ' + site.name + ' · ' + t.home}
          onClick={() => setOpen(false)}
        >
          {site.monogram}
          <span>.</span>
        </a>
        <div className="prefs flex items-center">
          <button
            lang="en"
            aria-label="English"
            aria-pressed={locale === 'en'}
            onClick={() => choose('en')}
          >
            <span>English</span>
          </button>
          <span aria-hidden>|</span>
          <button
            lang="es"
            aria-label="Español"
            aria-pressed={locale === 'es'}
            onClick={() => choose('es')}
          >
            <span>Español</span>
          </button>
          <button
            className="icon theme"
            aria-label={theme === 'dark' ? t.light : t.dark}
            onClick={toggle}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <button
            className="icon menu"
            ref={menu}
            aria-expanded={open}
            aria-controls="nav"
            aria-label={t.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="nav" aria-label={t.menu} className={open ? 'expanded' : ''}>
          {visible.map((s) => (
            <a
              key={s.id}
              href={'#' + s.id}
              aria-current={active === s.id ? 'location' : undefined}
              onClick={() => {
                setOpen(false)
                document.getElementById(s.id)?.focus({ preventScroll: true })
              }}
            >
              {t[s.key]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
export function Social() {
  return (
    <>
      {contact.links.map((l) => (
        <a key={l.url} href={l.url}>
          {l.name}
        </a>
      ))}
    </>
  )
}
export function Footer() {
  const { t } = useText()
  return (
    <footer className="wrap flex flex-wrap items-center gap-6">
      <span className="mr-auto">
        © {new Date().getFullYear()} {site.name} {site.demo && '· ' + t.demo}
      </span>
      <Social />
      <a href={home()}>
        {t.home} <ArrowUp />
      </a>
    </footer>
  )
}
