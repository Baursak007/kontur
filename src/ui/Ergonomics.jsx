import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Ergonomics() {
  const { t } = useLanguage()
  return (
    <section id="ergonomics" data-section className="story-section">
      <article className="glass card">
        <h2 className="section-title">{t.ergonomics.title}</h2>
        <p>{t.ergonomics.text}</p>
        <dl className="mt-5 specs">
          {t.ergonomics.specs.map(([name, value], i) => (
            <div key={i} className="flex justify-between gap-6 py-2.5">
              <dt className="muted">{name}</dt>
              <dd className="text-right">{value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  )
}
