import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Shield, Award, Users, ChevronDown, CheckCircle, ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import cyprianPhoto from '../../correctas/cypriano.jpeg';
import { useTranslations } from '../hooks/useTranslations';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabaseClient';
import { getTranslatedContent } from '../utils/offerTranslations';

interface WebOffer {
  id: string;
  title: string;
  description?: string;
  // Translation fields
  title_pl?: string;
  title_en?: string;
  title_es?: string;
  title_ru?: string;
  description_pl?: string;
  description_en?: string;
  description_es?: string;
  description_ru?: string;
  category_pl?: string;
  category_en?: string;
  category_es?: string;
  category_ru?: string;
  main_image: string;
  secondary_image_1?: string;
  secondary_image_2?: string;
  cost?: number;
  currency: string;
  can_fix: boolean;
  category?: string;
  status: 'open' | 'won' | 'abandoned';
  start_date?: string;
  end_date?: string;
  location?: string;
  features?: any;
  is_featured: boolean;
  order_index: number;
  is_active: boolean;
}


const Home = () => {
  const t = useTranslations();
  const { currentLanguage } = useLanguage();
  const [offers, setOffers] = useState<WebOffer[]>([]);
  const [loadingOffers, setLoadingOffers] = useState(true);

  useEffect(() => {
    fetchOffers();
  }, []);

  // Force re-render when language changes
  useEffect(() => {
    // This ensures the component re-renders when language changes
  }, [currentLanguage, t]);

  const fetchOffers = async () => {
    try {
      const { data, error } = await supabase
        .from('web_offers')
        .select('*')
        .eq('is_active', true)
        .order('is_featured', { ascending: false })
        .order('order_index', { ascending: true })
        .order('created_at', { ascending: false })
        .limit(3);

      if (error) throw error;
      setOffers(data || []);
    } catch (error) {
      console.error('Error fetching offers:', error);
    } finally {
      setLoadingOffers(false);
    }
  };
  return (
    <div className="min-h-screen font-sans" key={currentLanguage}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center pb-32">
        {/* Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10"></div>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 flex flex-col items-center text-center">
          <div className="max-w-5xl w-full flex flex-col items-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              {t.heroTitle} <span className="text-amber-300">{t.heroTitleHighlight}</span>
              <br />
              {t.heroTitleEnd}
            </h1>
            <p className="text-xl md:text-2xl text-white mb-12 font-medium drop-shadow-md tracking-wide max-w-3xl mx-auto">
              {t.heroSubtitle}
              <br className="hidden md:block" />
              {t.heroSubtitleLine2}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/447841934986"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/30 transition-colors"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                {t.whatsappButton}
              </a>
              <span className="text-sm text-white/80">
                {t.noCommission}
              </span>
            </div>

            {/* Features Strip */}
            <div className="mt-8 flex flex-col md:flex-row flex-wrap justify-center gap-4 md:gap-8 items-center bg-black/40 backdrop-blur-md px-6 py-6 md:px-8 md:py-4 rounded-3xl md:rounded-full border border-white/10 mx-auto max-w-xs md:max-w-none">
              <div className="flex items-center text-white group w-full md:w-auto justify-start md:justify-center pl-4 md:pl-0">
                <div className="bg-amber-500/20 p-2 rounded-full mr-3 group-hover:bg-amber-500/30 transition-colors shrink-0">
                  <CheckCircle className="h-5 w-5 text-amber-400" />
                </div>
                <span className="font-medium text-sm tracking-wide text-left">{t.specialistExperience}</span>
              </div>
              <div className="hidden md:block w-px h-8 bg-white/20"></div>
              <div className="flex items-center text-white group w-full md:w-auto justify-start md:justify-center pl-4 md:pl-0">
                <div className="bg-amber-500/20 p-2 rounded-full mr-3 group-hover:bg-amber-500/30 transition-colors shrink-0">
                  <Shield className="h-5 w-5 text-amber-400" />
                </div>
                <span className="font-medium text-sm tracking-wide text-left">{t.security100}</span>
              </div>
              <div className="hidden md:block w-px h-8 bg-white/20"></div>
              <div className="flex items-center text-white group w-full md:w-auto justify-start md:justify-center pl-4 md:pl-0">
                <div className="bg-amber-500/20 p-2 rounded-full mr-3 group-hover:bg-amber-500/30 transition-colors shrink-0">
                  <Users className="h-5 w-5 text-amber-400" />
                </div>
                <span className="font-medium text-sm tracking-wide text-left">{t.thousandsClients}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-amber-500 font-bold tracking-wider uppercase text-sm mb-3 block">{t.aboutLabel}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                {t.aboutTitle}
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                {t.aboutText1}
              </p>
              <p className="text-lg text-gray-600 mb-4">
                {t.aboutText2}
              </p>
              <p className="text-lg text-gray-600 mb-4">
                {t.aboutText3}
              </p>
              <p className="text-lg text-gray-600">
                {t.aboutText4}
              </p>
            </div>
            <div className="space-y-8">
              <div className="p-6 bg-white rounded-2xl shadow-lg border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="h-6 w-6 text-amber-500" />
                  <h3 className="text-xl font-bold text-slate-900">{t.whyUsTitle}</h3>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li>• {t.whyUs1}</li>
                  <li>• {t.whyUs2}</li>
                  <li>• {t.whyUs3}</li>
                  <li>• {t.whyUs4}</li>
                  <li>• {t.whyUs5}</li>
                </ul>
              </div>
              <div className="p-6 bg-white rounded-2xl shadow-lg border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-6 w-6 text-amber-500" />
                  <h3 className="text-xl font-bold text-slate-900">{t.forWhomTitle}</h3>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li>• {t.forWhom1}</li>
                  <li>• {t.forWhom2}</li>
                  <li>• {t.forWhom3}</li>
                  <li>• {t.forWhom4}</li>
                </ul>
              </div>
              <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="font-semibold">
                    {t.noCommissionTitle}
                  </p>
                  <p className="text-sm text-slate-200 mt-1">
                    {t.noCommissionText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects List Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center mb-16">
            <span className="text-amber-500 font-bold tracking-wider uppercase text-sm mb-2 block">{t.offersLabel}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              {t.exclusiveTitle} <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">{t.exclusiveHighlight}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t.exclusiveSubtitle}
            </p>
          </div>

          {loadingOffers ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : offers.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">{t.noOffersAvailable}</p>
            </div>
          ) : (
            offers.map((offer, index) => (
              <div 
                key={offer.id} 
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center group`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-1/2 relative">
                  <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500 z-10" />
                    <img
                      src={offer.main_image || '/images/imagen1.jpg'}
                      alt={offer.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                    />
                    {offer.location && (
                      <div className="absolute top-6 left-6 z-20">
                        <span className="bg-white/90 backdrop-blur-md text-slate-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-amber-500" />
                          {offer.location}
                        </span>
                      </div>
                    )}
                    {offer.is_featured && (
                      <div className="absolute top-6 right-6 z-20">
                        <span className="bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                          {t.featured}
                        </span>
                      </div>
                    )}
                  </div>
                  {/* Decorative element */}
                  <div className={`absolute -bottom-6 ${index % 2 === 0 ? '-left-6' : '-right-6'} w-24 h-24 bg-amber-500/10 rounded-full blur-xl -z-10`} />
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2 space-y-8">
                  <div>
                    {getTranslatedContent(offer, 'category', currentLanguage) && (
                      <div className="flex items-center gap-3 mb-4">
                        <span className="h-px w-12 bg-amber-500" />
                        <span className="text-amber-600 font-bold uppercase tracking-wider text-sm">
                          {getTranslatedContent(offer, 'category', currentLanguage)}
                        </span>
                      </div>
                    )}
                    <h2 className="text-4xl font-bold text-slate-900 mb-6 group-hover:text-amber-600 transition-colors">
                      {getTranslatedContent(offer, 'title', currentLanguage)}
                    </h2>
                    {getTranslatedContent(offer, 'description', currentLanguage) && (
                      <p className="text-gray-600 text-lg leading-relaxed mb-8">
                        {getTranslatedContent(offer, 'description', currentLanguage)}
                      </p>
                    )}
                    
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      {offer.cost && (
                        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                          <p className="text-sm text-gray-500 mb-1">{t.priceFrom}</p>
                          <p className="text-xl font-bold text-slate-900">
                            {new Intl.NumberFormat(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU', {
                              style: 'currency',
                              currency: offer.currency
                            }).format(offer.cost)}
                          </p>
                        </div>
                      )}
                      {offer.end_date && (
                        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                          <p className="text-sm text-gray-500 mb-1">{t.completion}</p>
                          <p className="text-xl font-bold text-slate-900">
                            {new Date(offer.end_date).toLocaleDateString(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU')}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <Link
                    to={currentLanguage === 'pl' ? `/projekty/${offer.id}` : `/projects/${offer.id}`}
                    className="inline-flex items-center justify-center px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-amber-500 transition-all duration-300 shadow-xl hover:shadow-amber-500/30 group/btn"
                  >
                    {t.seeFullOffer}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))
          )}

          <div className="mt-16 text-center">
            <Link 
              to={currentLanguage === 'pl' ? '/projekty' : '/projects'} 
              className="inline-flex items-center px-8 py-4 bg-white border border-slate-200 text-slate-900 font-bold rounded-xl hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all duration-300 shadow-lg hover:shadow-amber-500/20"
            >
              {t.seeAllProjects}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t.processTitle}
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
            <p className="mt-6 text-xl text-gray-600">{t.processSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
             {/* Connector Line for Desktop */}
             <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-200 to-transparent -translate-y-1/2 z-0"></div>

            {[
              {
                step: "01",
                title: t.step1Title,
                desc: t.step1Desc
              },
              {
                step: "02",
                title: t.step2Title,
                desc: t.step2Desc
              },
              {
                step: "03",
                title: t.step3Title,
                desc: t.step3Desc
              },
              {
                step: "04",
                title: t.step4Title,
                desc: t.step4Desc
              },
              {
                step: "05",
                title: t.step5Title,
                desc: t.step5Desc
              }
            ].map((item, idx) => (
              <div key={idx} className="relative p-8 bg-white rounded-2xl border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 group z-10 hover:-translate-y-2">
                <div className="absolute -top-6 left-8 text-6xl font-black text-slate-100 select-none group-hover:text-amber-500/20 transition-colors duration-300">{item.step}</div>
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xl mb-6 shadow-md mx-auto md:mx-0 relative z-10 group-hover:scale-110 transition-transform duration-300">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 relative z-10 group-hover:text-amber-600 transition-colors">{item.title}</h3>
                <p className="text-gray-600 relative z-10 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-amber-500/10 rounded-3xl blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-700">
                <img
                  src={cyprianPhoto}
                  alt="Cyprian Kwapisiewicz"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <span className="text-amber-400 font-bold tracking-wider uppercase text-sm mb-3 block">{t.founderLabel}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t.founderName}</h2>
              <p className="text-lg text-slate-200 mb-4">
                {t.founderText1}
              </p>
              <p className="text-lg text-slate-200 mb-4">
                {t.founderText2}
              </p>
              <p className="text-lg text-slate-200 mb-4">
                {t.founderText3}
              </p>
              <p className="text-lg text-slate-200">
                {t.founderText4}
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Contact Form Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-amber-500/5 skew-x-12 transform translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-blue-900/5 -skew-x-12 transform -translate-x-1/4"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-amber-600 font-bold tracking-wider uppercase text-sm mb-2 block">{t.contactLabel}</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                {t.contactTitle} <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700">{t.contactTitleHighlight}</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {t.contactSubtitle}
              </p>
              
              <div className="space-y-6">
                <div className="group flex items-start p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mt-1 group-hover:bg-blue-600 transition-colors duration-300">
                    <CheckCircle className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-slate-900">{t.individualConsultation}</h4>
                    <p className="text-gray-600 mt-1">{t.individualConsultationDesc}</p>
                  </div>
                </div>
                <div className="group flex items-start p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mt-1 group-hover:bg-amber-600 transition-colors duration-300">
                    <Shield className="h-6 w-6 text-amber-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-slate-900">{t.legalSecurity}</h4>
                    <p className="text-gray-600 mt-1">{t.legalSecurityDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full -z-10"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/5 rounded-tr-full -z-10"></div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
