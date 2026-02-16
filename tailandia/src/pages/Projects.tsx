import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight, Search, Filter, DollarSign, Tag, Star } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useTranslations } from '../hooks/useTranslations';
import { useLanguage } from '../context/LanguageContext';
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


const Projects = () => {
  const t = useTranslations();
  const { currentLanguage } = useLanguage();
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'won' | 'abandoned'>('all');
  const [offers, setOffers] = useState<WebOffer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchOffers, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchOffers = async () => {
    try {
      const { data, error } = await supabase
        .from('web_offers')
        .select('*')
        .eq('is_active', true)
        .order('is_featured', { ascending: false })
        .order('order_index', { ascending: true })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOffers(data || []);
    } catch (error) {
      console.error('Error fetching offers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOffers = filterStatus === 'all' 
    ? offers 
    : offers.filter(o => o.status === filterStatus);

  return (
    <div className="min-h-screen font-sans bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/imagen1.jpg" 
            alt="Luxury Projects" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-slate-900/90" />
        </div>
        
        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          <span className="text-amber-400 font-bold tracking-widest uppercase text-sm mb-4 block animate-fade-in-up">
            {t.projectsHeroLabel}
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
            {t.projectsHeroTitle} <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-600">{t.projects}</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            {t.projectsHeroSubtitle}
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="relative z-20 -mt-10 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl border border-gray-100 p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-500 w-full md:w-auto">
            <Filter className="h-5 w-5 text-amber-500" />
            <span className="font-semibold">{t.filterLabel}</span>
          </div>
          
          <div className="flex flex-wrap gap-2 w-full md:w-auto justify-center md:justify-end">
            {(['all', 'open', 'won', 'abandoned'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  filterStatus === status
                    ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? t.filterAll : 
                 status === 'open' ? t.filterOpen :
                 status === 'won' ? t.filterWon :
                 t.filterAbandoned}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Offers List */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredOffers.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">{t.noOffersAvailable}</p>
            </div>
          ) : (
            <div className="space-y-24">
              {filteredOffers.map((offer, index) => (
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
                      <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
                        {offer.is_featured && (
                          <span className="bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 w-fit">
                            <Star size={14} fill="currentColor" />
                            {t.featured}
                          </span>
                        )}
                        {getTranslatedContent(offer, 'category', currentLanguage) && (
                          <span className="bg-white/90 backdrop-blur-md text-slate-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 w-fit">
                            <Tag className="h-4 w-4 text-amber-500" />
                            {getTranslatedContent(offer, 'category', currentLanguage)}
                          </span>
                        )}
                        {offer.location && (
                          <span className="bg-white/90 backdrop-blur-md text-slate-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 w-fit">
                            <MapPin className="h-4 w-4 text-amber-500" />
                            {offer.location}
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-6 right-6 z-20">
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          offer.status === 'open' ? 'bg-green-100 text-green-700' :
                          offer.status === 'won' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {offer.status === 'open' ? t.filterOpen :
                           offer.status === 'won' ? t.filterWon :
                           t.filterAbandoned}
                        </span>
                      </div>
                    </div>
                    {/* Decorative element */}
                    <div className={`absolute -bottom-6 ${index % 2 === 0 ? '-left-6' : '-right-6'} w-24 h-24 bg-dots-pattern opacity-20 -z-10`} />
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
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">
                          {getTranslatedContent(offer, 'description', currentLanguage)}
                        </p>
                      )}
                      
                      {/* Info Grid */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {offer.cost && (
                          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                            <div className="flex items-center gap-2 text-gray-500 mb-1">
                              <DollarSign className="h-4 w-4" />
                              <span className="text-xs">{t.cost}</span>
                            </div>
                            <p className="text-xl font-bold text-slate-900">
                              {new Intl.NumberFormat(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU', {
                                style: 'currency',
                                currency: offer.currency
                              }).format(offer.cost)}
                            </p>
                          </div>
                        )}
                        {offer.can_fix && (
                          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                            <div className="flex items-center gap-2 text-gray-500 mb-1">
                              <span className="text-xs">{t.canFix}</span>
                            </div>
                            <p className="text-xl font-bold text-green-600">{t.available}</p>
                          </div>
                        )}
                      </div>

                        {(offer.start_date || offer.end_date) && (
                        <div className="flex items-center gap-2 text-gray-500 mb-8">
                          <Calendar className="h-5 w-5 text-amber-500" />
                          {offer.start_date && (
                            <span>{t.startDate} {new Date(offer.start_date).toLocaleDateString(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU')}</span>
                          )}
                          {offer.end_date && (
                            <>
                              <span>•</span>
                              <span>{t.endDate} {new Date(offer.end_date).toLocaleDateString(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU')}</span>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    <Link
                      to={currentLanguage === 'pl' ? `/projekty/${offer.id}` : `/projects/${offer.id}`}
                      className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-full font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-amber-500/30 group"
                    >
                      <span>{t.viewDetails}</span>
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projects;
