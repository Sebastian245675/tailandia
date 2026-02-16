import { useState } from 'react'
import { LogOut, User as UserIcon, ChevronDown, Globe } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'

export default function Header() {
  const { user, logout } = useAuth()
  const { t, language, setLanguage } = useLanguage()
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)
  const initial = user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'

  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'pl', name: 'Polski', flag: '🇵🇱' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' }
  ]

  return (
    <header className="bg-white border-b border-gray-100 px-3 md:px-6 sticky top-0 z-30 h-10 flex items-center shadow-sm">
      <div className="flex-1"></div>
      <div className="flex items-center gap-1.5 md:gap-2">
        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="w-6.5 h-6.5 flex items-center justify-center bg-[#6c5ce7] text-white rounded-full transition-all hover:bg-[#5a4fcf] shadow-sm"
            title={t('language')}
          >
            <Globe size={13} />
          </button>
          {showLanguageMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowLanguageMenu(false)}
              ></div>
              <div className="absolute right-0 mt-1.5 w-40 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                <div className="p-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as 'es' | 'en' | 'pl' | 'ru')
                        setShowLanguageMenu(false)
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                        language === lang.code
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                      {language === lang.code && (
                        <span className="ml-auto text-blue-600">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative ml-1.5">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-1 hover:bg-gray-50 p-0.5 rounded-lg transition-all"
          >
            <div className="w-7 h-7 flex items-center justify-center bg-[#8b919d] text-white font-bold rounded-full border border-gray-100 shadow-sm text-[9px] uppercase">
              {initial}
            </div>
            <ChevronDown size={10} className={`text-gray-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
          </button>

          {showProfileMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowProfileMenu(false)}
              ></div>
              <div className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                <div className="p-3 border-b border-gray-50 bg-gray-50/30">
                  <p className="text-[10px] font-black text-gray-900 truncate leading-tight">{user?.name || 'User'}</p>
                  <p className="text-[9px] text-gray-400 truncate mt-0.5">{user?.email}</p>
                </div>
                <div className="p-1">
                  <button className="flex items-center gap-2.5 w-full px-2.5 py-2 text-[11px] font-bold text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-all">
                    <UserIcon size={12} />
                    {t('profile')}
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      logout();
                    }}
                    className="flex items-center gap-2.5 w-full px-2.5 py-2 text-[11px] font-bold text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <LogOut size={12} />
                    {t('logout')}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .h-6\\.5 { height: 1.625rem; }
        .w-6\\.5 { width: 1.625rem; }
      `}} />
    </header>
  )
}
