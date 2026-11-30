import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Faq() {
  const { t } = useLanguage()
  return (
    <section id="faq" className="info info--stone">
      <div className="mx-auto max-w-2xl">
        <h2 className="section-title">{t.faq.title}</h2>
        <div className="mt-6">
          {/* key по номеру: открытый вопрос не закрывается при смене языка */}
          {t.faq.items.map(([question, answer], i) => (
            <details key={i} className="faq" name="faq">
              <summary>{question}</summary>
              <p className="muted pb-5">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
