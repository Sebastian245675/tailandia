import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  MessageSquare,
  Settings,
  ChevronDown,
  Search,
  Zap,
  Menu,
  X,
  User as UserIcon,
  Globe
} from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { supabase } from '@/lib/supabaseClient'

const menuItems = [
  { path: '/dashboard', icon: LayoutDashboard, labelKey: 'dashboard' },
  { path: '/projects', icon: FolderKanban, labelKey: 'projects' },
  { path: '/leads', icon: Users, labelKey: 'leads' },
  { path: '/messages', icon: MessageSquare, labelKey: 'messages' },
  { path: '/website', icon: Globe, labelKey: 'website' },
]

export default function Sidebar() {
  const location = useLocation()
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [companyName, setCompanyName] = useState('XENBUX')
  const [logoUrl, setLogoUrl] = useState('')
  const [showAccountsMenu, setShowAccountsMenu] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetchSettings()
    
    // Keyboard shortcut for search
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    
    // Subscribe to changes in settings
    const subscription = supabase
      .channel('settings-changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'settings'
        },
        (payload) => {
          if (payload.new.company_logo) setLogoUrl(payload.new.company_logo)
          if (payload.new.company_name) setCompanyName(payload.new.company_name)
        }
      )
      .subscribe()

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      subscription.unsubscribe()
    }
  }, [])

  const fetchSettings = async () => {
    const { data } = await supabase.from('settings').select('company_name, company_logo').single()
    if (data) {
      if (data.company_name) setCompanyName(data.company_name)
      if (data.company_logo) setLogoUrl(data.company_logo)
    }
  }

  const nameParts = companyName.split(' ')
  const firstPart = nameParts[0]?.slice(0, 3).toUpperCase() || 'XEN'
  const secondPart = nameParts[0]?.slice(3).toUpperCase() || (nameParts[1] ? nameParts[1].toUpperCase() : 'BUX')

  // Filter menu items based on search term
  const filteredMenuItems = menuItems.filter(item => {
    if (!searchTerm) return true
    const label = t(item.labelKey).toLowerCase()
    return label.includes(searchTerm.toLowerCase())
  })

  return (
    <>
      <button
        className="md:hidden fixed top-2 left-4 z-50 p-2 bg-[#2c3344] text-white rounded shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed md:sticky top-0 left-0 z-40 w-64 md:w-52 bg-[#2c3344] text-[#b2bac2] h-screen flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}
      >
        <div className="p-4 flex flex-col gap-4">
          <div className="flex items-center justify-center mb-2 px-1 h-24">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className="h-full max-w-full rounded object-contain" />
            ) : (
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-[#f39c12] text-lg font-black tracking-widest uppercase truncate shrink-0">{firstPart}</span>
                <span className="text-white text-lg font-black tracking-widest uppercase truncate">{secondPart}</span>
              </div>
            )}
          </div>

          <div className="bg-[#3b445a] rounded-lg p-1.5 flex items-center justify-between border border-white/5 shadow-inner cursor-pointer hover:bg-[#434d66] transition-all">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded bg-gray-500/50 flex items-center justify-center text-white/70 shrink-0">
                <UserIcon size={12} />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-white text-[10px] font-bold leading-tight truncate">{companyName}</span>
                <span className="text-gray-400 text-[8px] truncate">{t('admin_panel')}</span>
              </div>
            </div>
            <ChevronDown size={10} className="text-gray-500 mr-0.5 shrink-0" />
          </div>

          <div className="relative group">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#3b445a] text-white text-[10px] py-1.5 pr-10 pl-8 rounded-md border border-white/5 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all shadow-inner"
            />
            <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <span className="text-[8px] text-gray-500 font-mono">ctrlK</span>
              <div className="p-0.5 rounded-full bg-blue-500/20 text-blue-400">
                <Zap size={8} fill="currentColor" />
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-1 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-[#434d66] scrollbar-track-transparent">
          <ul className="space-y-0.5">
            {filteredMenuItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => {
                      setIsOpen(false)
                      setSearchTerm('')
                    }}
                    className={`flex items-center gap-3 px-4 py-2 transition-all border-l-4 ${isActive
                        ? 'bg-[#1b212f] text-white border-[#f39c12]'
                        : 'text-[#b2bac2] hover:text-white hover:bg-[#3b445a]/50 border-transparent'
                      }`}
                  >
                    <Icon size={15} className={`${isActive ? 'text-white' : 'text-[#8492a6]'}`} />
                    <span className="flex-1 text-[12px] font-medium tracking-tight">
                      {t(item.labelKey)}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-white/5 bg-[#1b212f]/30 p-2 space-y-1">
          {/* Settings Link with Chevron */}
          <div className="flex items-center justify-between">
            <Link
              to="/settings"
              onClick={() => setIsOpen(false)}
              className={`flex-1 flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${location.pathname === '/settings' ? 'bg-[#3b445a] text-white' : 'text-[#b2bac2] hover:text-white hover:bg-[#3b445a]'}`}
            >
              <Settings size={15} />
              <span className="text-[12px] font-medium">{t('settings')}</span>
            </Link>
            <button
              type="button"
              onClick={() => setShowAccountsMenu(!showAccountsMenu)}
              className="p-2.5 text-[#b2bac2] hover:text-white transition-colors"
            >
              <ChevronDown 
                size={14} 
                className={`transition-transform ${showAccountsMenu ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {/* Submenu */}
          {showAccountsMenu && (
            <div className="ml-4 space-y-1 bg-[#3b445a]/30 rounded-lg p-2">
              <Link
                to="/sub-accounts"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all text-[#b2bac2] hover:text-white hover:bg-[#3b445a] text-[12px] font-medium ${location.pathname === '/sub-accounts' ? 'bg-[#3b445a] text-white' : ''}`}
              >
                <Users size={14} />
                {t('sub_accounts')}
              </Link>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
