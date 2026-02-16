import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { supabase } from '../lib/supabaseClient'

interface SiteLanguage {
  id: string
  code: string
  name: string
  native_name: string
  is_active: boolean
  is_default: boolean
  flag_emoji: string
}

interface LanguageContextType {
  currentLanguage: string
  languages: SiteLanguage[]
  setLanguage: (code: string) => void
  loading: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<string>('pl')
  const [languages, setLanguages] = useState<SiteLanguage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLanguages()
    // Load saved language from localStorage
    const savedLang = localStorage.getItem('site_language')
    if (savedLang) {
      setCurrentLanguage(savedLang)
    }
  }, [])

  const fetchLanguages = async () => {
    try {
      const { data, error } = await supabase
        .from('site_languages')
        .select('*')
        .eq('is_active', true)
        .order('is_default', { ascending: false })
        .order('name')

      if (error) throw error

      const activeLanguages = data || []
      setLanguages(activeLanguages)

      // Set default language if not saved
      if (!localStorage.getItem('site_language')) {
        const defaultLang = activeLanguages.find(l => l.is_default) || activeLanguages[0]
        if (defaultLang) {
          setCurrentLanguage(defaultLang.code)
          localStorage.setItem('site_language', defaultLang.code)
        }
      }
    } catch (error) {
      console.error('Error fetching languages:', error)
    } finally {
      setLoading(false)
    }
  }

  const setLanguage = (code: string) => {
    setCurrentLanguage(code)
    localStorage.setItem('site_language', code)
    // Update document lang attribute
    document.documentElement.lang = code
  }

  useEffect(() => {
    document.documentElement.lang = currentLanguage
  }, [currentLanguage])

  return (
    <LanguageContext.Provider value={{ currentLanguage, languages, setLanguage, loading }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
