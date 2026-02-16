import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Palmtree, ChevronDown } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '../context/LanguageContext';
import { useTranslations } from '../hooks/useTranslations';
import { supabase } from '../lib/supabaseClient';

const Navbar = () => {
  const { currentLanguage } = useLanguage();
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const [landingLogoUrl, setLandingLogoUrl] = useState<string>('');
  const [landingLogoEnabled, setLandingLogoEnabled] = useState<boolean>(true);
  const [loadingLogo, setLoadingLogo] = useState(true);
  const [logoTimestamp, setLogoTimestamp] = useState<number>(Date.now());

  React.useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  useEffect(() => {
    fetchLandingLogoSettings();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('landing-logo-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'site_settings'
        },
        (payload: any) => {
          // Only refresh if it's a landing logo setting
          if (payload.new?.setting_key === 'landing_logo_url' || payload.new?.setting_key === 'landing_logo_enabled') {
            console.log('Landing logo setting changed:', payload);
            fetchLandingLogoSettings();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchLandingLogoSettings = async () => {
    setLoadingLogo(true);
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('setting_key, setting_value')
        .in('setting_key', ['landing_logo_url', 'landing_logo_enabled']);

      if (error) throw error;

      const logoSetting = data?.find((item: any) => item.setting_key === 'landing_logo_url');
      const enabledSetting = data?.find((item: any) => item.setting_key === 'landing_logo_enabled');

      console.log('Landing logo settings:', { logoSetting, enabledSetting });

      if (logoSetting?.setting_value) {
        const logoUrl = logoSetting.setting_value;
        console.log('Setting landing logo URL:', logoUrl);
        setLandingLogoUrl(logoUrl);
        // Update timestamp to force image reload
        setLogoTimestamp(Date.now());
      } else {
        console.log('No landing logo URL found');
        setLandingLogoUrl('');
      }

      const enabledValue = enabledSetting?.setting_value;
      if (typeof enabledValue === 'boolean') {
        setLandingLogoEnabled(enabledValue);
      } else if (typeof enabledValue === 'string') {
        setLandingLogoEnabled(enabledValue === 'true');
      } else {
        // Default to true if not set
        setLandingLogoEnabled(true);
      }
      
      console.log('Landing logo state:', { 
        url: logoSetting?.setting_value, 
        enabled: typeof enabledValue === 'boolean' ? enabledValue : (enabledValue === 'true')
      });
    } catch (error: any) {
      console.error('Error fetching landing logo settings:', error);
    } finally {
      setLoadingLogo(false);
    }
  };

  // Navigation items with translations
  const navItemsByLang: Record<string, Array<{ name: string; path: string; hasDropdown?: boolean }>> = {
    pl: [
      { name: 'Strona Główna', path: '/' },
      { name: 'Oferty', path: '/projekty' },
      { name: 'Dlaczego My?', path: '/inwestycje-w-tajlandii', hasDropdown: true },
      { name: 'Kontakt', path: '/kontakt' },
    ],
    en: [
      { name: 'Home', path: '/' },
      { name: 'Offers', path: '/projects' },
      { name: 'Why Us?', path: '/investments', hasDropdown: true },
      { name: 'Contact', path: '/contact' },
    ],
    es: [
      { name: 'Inicio', path: '/' },
      { name: 'Ofertas', path: '/projects' },
      { name: '¿Por Qué Nosotros?', path: '/investments', hasDropdown: true },
      { name: 'Contacto', path: '/contact' },
    ],
    ru: [
      { name: 'Главная', path: '/' },
      { name: 'Предложения', path: '/projects' },
      { name: 'Почему мы?', path: '/investments', hasDropdown: true },
      { name: 'Контакты', path: '/contact' },
    ],
  };

  const navItems = navItemsByLang[currentLanguage] || navItemsByLang['pl'];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-black/80 backdrop-blur-md shadow-lg py-2' 
        : 'bg-gradient-to-b from-black/80 to-transparent pt-4 pb-2'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group">
            {landingLogoEnabled && landingLogoUrl && !loadingLogo ? (
              <img 
                src={`${landingLogoUrl}?t=${logoTimestamp}`}
                alt="Logo" 
                className="h-16 w-auto max-w-[200px] object-contain"
                onError={(e) => {
                  console.error('Error loading landing logo:', landingLogoUrl);
                  // Fallback to default if image fails to load
                  e.currentTarget.style.display = 'none';
                }}
                onLoad={() => {
                  console.log('Landing logo loaded successfully:', landingLogoUrl);
                }}
              />
            ) : (
              <>
                <Palmtree className="h-10 w-10 text-amber-400 mt-1" />
                <div className="flex flex-col">
                  <span className="text-xl font-serif tracking-widest text-white font-bold leading-none">
                    APARTAMENTY
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-serif tracking-widest text-white uppercase">
                      w <span className="text-amber-400">TAJLANDII</span>
                    </span>
                  </div>
                  <span className="text-sm text-gray-300 font-handwriting italic -mt-1" style={{ fontFamily: 'cursive' }}>
                    by Cyprian
                  </span>
                </div>
              </>
            )}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'text-white'
                      : 'text-gray-200 hover:text-amber-400'
                  }`}
                >
                  {item.name}
                  {item.hasDropdown && <ChevronDown className="ml-1 h-3 w-3" />}
                </Link>
              ))}
            </div>

            {/* Language Selector */}
            <LanguageSelector />

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/447841934986"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full transition-all duration-300 shadow-lg border border-white/20"
            >
              <svg
                className="h-5 w-5 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span className="font-semibold text-sm">{t.whatsappButton}</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-amber-400 p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-slate-900/95 backdrop-blur-md border-b border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-400 hover:bg-slate-800/50"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-3 py-2">
                <LanguageSelector />
              </div>
              <a
                href="https://wa.me/447841934986"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-3 py-2 mt-4 text-[#25D366] font-semibold"
              >
                <svg
                  className="h-5 w-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                {t.whatsappButton}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;