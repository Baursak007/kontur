import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { reducedMotion } from '../hooks/motion.js'

const BAR = { dark: '#1c1e21', light: '#e9e7e2' } // цвет панели браузера на телефоне

/** Начальную тему выставляет скрипт в index.html, чтобы страница не мигала. */
export default function ThemeToggle() {
  const { t } = useLanguage()
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme])
  }, [theme])

  const toggle = (event) => {
    const root = document.documentElement
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      root.dataset.theme = next
      flushSync(() => setTheme(next))
      try {
        localStorage.setItem('theme', next)
      } catch {
        // выбор просто не сохранится
      }
    }
    // Без поддержки View Transitions тема меняется мгновенно
    if (!document.startViewTransition || reducedMotion()) return apply()

    // Новая тема расходится кругом от кнопки
    const box = event.currentTarget.getBoundingClientRect()
    root.style.setProperty('--reveal-x', `${box.left + box.width / 2}px`)
    root.style.setProperty('--reveal-y', `${box.top + box.height / 2}px`)
    document.startViewTransition(apply)
  }

  const label = theme === 'dark' ? t.nav.toLight : t.nav.toDark

  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" className="theme-icon" aria-hidden="true">
        {theme === 'dark' ? (
          <g key="sun" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
          </g>
        ) : (
          <path key="moon" d="M20 14.5A8.5 8.5 0 0 1 9.500 4a8.5 8.5 0 1 0 10.500 10.500Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  )
}
