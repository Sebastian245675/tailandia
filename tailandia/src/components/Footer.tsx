import React from 'react';
import { Link } from 'react-router-dom';
import { Palmtree, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import { useTranslations } from '../hooks/useTranslations';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const t = useTranslations();
  const { currentLanguage } = useLanguage();

  const navPaths = {
    home: currentLanguage === 'pl' ? '/' : '/',
    offers: currentLanguage === 'pl' ? '/projekty' : '/projects',
    whyUs: currentLanguage === 'pl' ? '/inwestycje-w-tajlandii' : '/investments',
    contact: currentLanguage === 'pl' ? '/kontakt' : '/contact',
  };
  
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-start space-x-2 group">
              <Palmtree className="h-8 w-8 text-amber-400" />
              <div className="flex flex-col">
                <span className="text-lg font-serif tracking-widest text-white font-bold leading-none">
                  APARTAMENTY
                </span>
                <span className="text-xs font-serif tracking-widest text-white uppercase">
                  w <span className="text-amber-400">TAJLANDII</span>
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.footerDescription}
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="https://www.youtube.com/@Cyprianzphuket" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors" aria-label="YouTube"><Youtube size={20} /></a>
              <a href="https://www.tiktok.com/@nieruchomoscitajl?_r=1&_t=ZS-93RkNJu7IXa" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors" aria-label="TikTok">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/nieruchomosci_tajlandia_phuket?igsh=NjR3MmV5ZjU1YjFp&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="https://www.facebook.com/share/1AWY8M3wvq/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors" aria-label="Facebook"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif font-semibold mb-4 text-lg">{t.navigation}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to={navPaths.home} className="hover:text-amber-400 transition-colors">{t.home}</Link></li>
              <li><Link to={navPaths.offers} className="hover:text-amber-400 transition-colors">{t.offers}</Link></li>
              <li><Link to={navPaths.whyUs} className="hover:text-amber-400 transition-colors">{t.whyUs}</Link></li>
              <li><Link to={navPaths.contact} className="hover:text-amber-400 transition-colors">{t.contact}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-serif font-semibold mb-4 text-lg">{t.contact}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <span className="whitespace-pre-line">{t.footerAddress}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <a href="tel:+447841934986" className="hover:text-amber-400 transition-colors">+44 7841 934986</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <a href="mailto:pbtcyprian@outlook.com" className="hover:text-amber-400 transition-colors">pbtcyprian@outlook.com</a>
              </li>
            </ul>
          </div>

          {/* Legal / RODO */}
          <div>
            <h3 className="text-white font-serif font-semibold mb-4 text-lg">{t.legal}</h3>
            <ul className="space-y-2 text-sm mb-4">
              <li><Link to={currentLanguage === 'pl' ? '/informacje-prawne' : '/disclaimer'} className="hover:text-amber-400 transition-colors">{t.legalInfoDisclaimer}</Link></li>
              <li><Link to={currentLanguage === 'pl' ? '/polityka-prywatnosci' : '/privacy-policy'} className="hover:text-amber-400 transition-colors">{t.privacyPolicy}</Link></li>
              <li><Link to={currentLanguage === 'pl' ? '/regulamin' : '/terms'} className="hover:text-amber-400 transition-colors">{t.termsOfService}</Link></li>
            </ul>
            <p className="text-xs text-slate-500 leading-tight">
              {t.footerLegalText}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {t.allRightsReserved}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
