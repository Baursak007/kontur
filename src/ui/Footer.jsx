import { CONTACTS, PRODUCT } from '../config/product.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Footer() {
  const { t } = useLanguage()
  const links = [
    CONTACTS.whatsapp && ['WhatsApp', `https://wa.me/${CONTACTS.whatsapp}`],
    CONTACTS.instagram && ['Instagram', `https://instagram.com/${CONTACTS.instagram}`],
    CONTACTS.email && [CONTACTS.email, `mailto:${CONTACTS.email}`],
  ].filter(Boolean)

  return (
    <footer className="footer">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.footer.blocks.map(([title, text]) => (
            <div key={title}>
              <h2 className="font-medium text-white">{title}</h2>
              <p className="mt-2">{text}</p>
            </div>
          ))}
          <div>
            <h2 className="font-medium text-white">{t.footer.contacts}</h2>
            {links.length ? (
              <ul className="mt-2 space-y-1">
                {links.map(([label, href]) => (
                  <li key={href}><a className="nav-link" href={href} target="_blank" rel="noreferrer">{label}</a></li>
                ))}
              </ul>
            ) : (
              <p className="mt-2">{t.footer.noContacts}</p>
            )}
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6">
          <p>© {new Date().getFullYear()} {PRODUCT.brand}. {t.footer.demo}</p>
          <a href="#top" className="nav-link text-white">{t.footer.top}</a>
        </div>
      </div>
    </footer>
  )
}
