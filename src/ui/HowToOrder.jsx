import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function HowToOrder() {
  const { t } = useLanguage()
  return (
    <section id="how" className="info">
      <div className="mx-auto max-w-5xl">
        <h2 className="section-title">{t.steps.title}</h2>
        <ol className="steps">
          {t.steps.items.map(([title, text], i) => (
            <li key={i}>
              <h3 className="font-medium">{title}</h3>
              <p className="muted mt-1">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
