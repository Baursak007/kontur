import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { STRINGS } from './strings.js'
import { reducedMotion } from '../hooks/motion.js'

export const LANGUAGES = [['ru', 'RU'], ['kk', 'KZ'], ['en', 'EN']]

// Должно совпадать с длительностью перехода .i18n в index.css
const FADE_MS = 220

const Context = createContext(null)

function initialLanguage() {
  try {
    const saved = localStorage.getItem('lang')
    if (STRINGS[saved]) return saved
  } catch {
    // хранилище может быть запрещено в браузере
  }
  return 'ru'
}

export function LanguageProvider({ children }) {
  const [lang, setCurrent] = useState(initialLanguage)
  const [selected, setSelected] = useState(lang) // подсвечивается сразу после клика
  const timer = useRef()

  // Тексты гаснут, меняются и проявляются снова
  const setLang = (next) => {
    clearTimeout(timer.current)
    setSelected(next)
    if (next === lang) {
      delete document.documentElement.dataset.switching
    } else if (reducedMotion()) {
      setCurrent(next)
    } else {
      document.documentElement.dataset.switching = ''
      timer.current = setTimeout(() => setCurrent(next), FADE_MS)
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = STRINGS[lang].title
    delete document.documentElement.dataset.switching
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // выбор просто не сохранится
    }
  }, [lang])

  useEffect(() => () => clearTimeout(timer.current), [])

  return <Context.Provider value={{ lang, selected, setLang, t: STRINGS[lang] }}>{children}</Context.Provider>
}

export const useLanguage = () => useContext(Context)
