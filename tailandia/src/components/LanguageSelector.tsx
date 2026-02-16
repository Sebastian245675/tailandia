import React, { useState, useRef, useEffect } from 'react'
import { Globe, ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const LanguageSelector = () => {
  const { currentLanguage, languages, setLanguage, loading } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentLang = languages.find(l => l.code === currentLanguage)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (loading || languages.length === 0) {
    return null
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-white hover:text-amber-400 transition-colors rounded-lg hover:bg-white/10"
        aria-label="Select language"
      >
        <Globe className="h-4 w-4" />
        {currentLang && (
          <>
            <span className="text-lg">{currentLang.flag_emoji}</span>
            <span className="hidden sm:inline text-sm font-medium">{currentLang.code.toUpperCase()}</span>
          </>
        )}
        <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-slate-900/95 backdrop-blur-md border border-white/10 rounded-lg shadow-xl min-w-[200px] z-50 overflow-hidden">
          {languages.map((lang) => (
            <button
              key={lang.id}
              onClick={() => {
                setLanguage(lang.code)
                setIsOpen(false)
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/10 transition-colors ${
                currentLanguage === lang.code ? 'bg-amber-500/20 text-amber-400' : 'text-white'
              }`}
            >
              <span className="text-xl">{lang.flag_emoji}</span>
              <div className="flex-1">
                <div className="font-medium">{lang.native_name}</div>
                <div className="text-xs text-gray-400">{lang.name}</div>
              </div>
              {currentLanguage === lang.code && (
                <span className="text-amber-400 text-xs">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default LanguageSelector
