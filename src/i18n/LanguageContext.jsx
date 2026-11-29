import { createContext, useContext, useEffect, useState } from 'react'
import { STRINGS } from './strings.js'

export const LANGUAGES = [['ru', 'RU'], ['kk', 'KZ'], ['en', 'EN']]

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
  const [lang, setLang] = useState(initialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = STRINGS[lang].title
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // выбор просто не сохранится
    }
  }, [lang])

  return <Context.Provider value={{ lang, setLang, t: STRINGS[lang] }}>{children}</Context.Provider>
}

export const useLanguage = () => useContext(Context)
