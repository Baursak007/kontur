import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Materials() {
  const { t } = useLanguage()
  return (
    <section id="materials" data-section className="story-section">
      <article className="glass card">
        <h2 className="section-title">{t.materials.title}</h2>
        <p>{t.materials.text}</p>
        <dl className="mt-7 grid grid-cols-2 gap-6">
          {t.materials.stats.map(([value, label]) => (
            <div key={label}><dt className="stat">{value}</dt><dd>{label}</dd></div>
          ))}
        </dl>
      </article>
    </section>
  )
}
