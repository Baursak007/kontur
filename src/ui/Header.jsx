import { useEffect, useState } from 'react'
import { PRODUCT } from '../config/product.js'
import { LANGUAGES, useLanguage } from '../i18n/LanguageContext.jsx'
import ThemeToggle from './ThemeToggle.jsx'

// Порядок совпадает с порядком секций на странице
const LINKS = ['materials', 'ergonomics', 'buy', 'catalog', 'faq']

export default function Header() {
  const { selected, setLang, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = LINKS.map((id) => (
    <a key={id} href={`#${id}`} className="nav-link" onClick={() => setOpen(false)}>{t.nav[id]}</a>
  ))

  return (
    <header className="header fixed inset-x-0 top-0 z-20" data-solid={scrolled || open || undefined}>
      <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-10">
        <a href="#top" className="text-lg font-medium tracking-tight">{PRODUCT.brand}</a>
        <nav className="i18n hidden gap-8 text-sm lg:flex">{links}</nav>
        <div className="flex items-center gap-2">
          <div role="group" aria-label={t.nav.language} className="flex">
            {LANGUAGES.map(([code, label]) => (
              <button key={code} type="button" aria-pressed={code === selected} onClick={() => setLang(code)} className="lang">
                {label}
              </button>
            ))}
          </div>
          <ThemeToggle />
          <button type="button" className="icon-button lg:hidden" aria-expanded={open} aria-controls="menu" aria-label={t.nav.menu} onClick={() => setOpen(!open)}>
            <span className="burger" />
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" className="menu i18n lg:hidden">{links}</nav>
      )}
    </header>
  )
}
