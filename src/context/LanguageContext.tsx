import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Language = 'id' | 'en'

type LanguageContextType = {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('arieff-lang')
      if (saved === 'id' || saved === 'en') return saved
    }
    return 'id' // Default: Bahasa Indonesia
  })

  const setLang = (newLang: Language) => {
    setLangState(newLang)
    if (typeof window !== 'undefined') {
      localStorage.setItem('arieff-lang', newLang)
    }
  }

  const toggleLang = () => {
    setLang(lang === 'id' ? 'en' : 'id')
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'id'
        ? 'Arief Dwi Firmansyah — Full Stack Developer'
        : 'Arief Dwi Firmansyah — Full Stack Developer'
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
