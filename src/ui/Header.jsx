import { PRODUCT } from '../config/product.js'
import { LANGUAGES, useLanguage } from '../i18n/LanguageContext.jsx'

// Второе значение: показывать ли ссылку на телефоне
const LINKS = [
  ['materials', false],
  ['ergonomics', false],
  ['catalog', true],
  ['buy', true],
]

export default function Header() {
  const { lang, setLang, t } = useLanguage()
  return (
    <header className="header fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-3 px-4 py-4 md:px-10">
      <a href="#top" className="text-lg font-medium tracking-tight">{PRODUCT.brand}</a>
      <div className="flex items-center gap-4 text-sm lg:gap-10">
        <nav className="flex gap-4 lg:gap-8">
          {LINKS.map(([id, onPhone]) => (
            <a key={id} href={`#${id}`} className={`nav-link ${onPhone ? '' : 'hidden md:block'}`}>{t.nav[id]}</a>
          ))}
        </nav>
        <div role="group" aria-label={t.nav.language} className="flex gap-1">
          {LANGUAGES.map(([code, label]) => (
            <button key={code} type="button" aria-pressed={code === lang} onClick={() => setLang(code)} className="lang">
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
