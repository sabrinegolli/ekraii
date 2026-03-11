import { createContext, useContext, useState } from 'react'
import { translations, defaultLang } from './i18n'

const LangContext = createContext()

export function LangProvider({ children }) {
  const [lang, setLang] = useState(defaultLang)
  const t = translations[lang]
  const isRTL = lang === 'ar'

  return (
    <LangContext.Provider value={{ lang, setLang, t, isRTL }}>
      <div dir={isRTL ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
