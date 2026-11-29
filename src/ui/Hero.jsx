import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section id="top" data-section className="flex min-h-svh flex-col items-center justify-between px-5 pb-8 pt-24 text-center">
      <h1 className="hero-title">{t.hero.title}</h1>
      <p className="max-w-md text-balance text-base text-white/70">{t.hero.text}</p>
    </section>
  )
}
