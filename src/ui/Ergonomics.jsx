import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Ergonomics() {
  const { t } = useLanguage()
  return (
    <section id="ergonomics" data-section className="story-section">
      <article className="glass card">
        <h2 className="section-title">{t.ergonomics.title}</h2>
        <p>{t.ergonomics.text}</p>
        <dl className="mt-5 divide-y divide-white/10">
          {t.ergonomics.specs.map(([name, value]) => (
            <div key={name} className="flex justify-between gap-6 py-2.5">
              <dt className="text-white/60">{name}</dt>
              <dd className="text-right text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  )
}
