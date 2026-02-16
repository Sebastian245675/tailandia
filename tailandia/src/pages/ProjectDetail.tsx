import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { MapPin, Calendar, ArrowLeft, CheckCircle, Image as ImageIcon, DollarSign, BarChart3, Tag, Star, Video, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import ContactForm from '../components/ContactForm';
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
  main_video?: string;
  secondary_video_1?: string;
  secondary_video_2?: string;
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


const ProjectDetail = () => {
  const { id } = useParams();
  const t = useTranslations();
  const { currentLanguage } = useLanguage();
  const [offer, setOffer] = useState<WebOffer | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    fetchOffer();
  }, [id]);

  const fetchOffer = async () => {
    try {
      const { data, error } = await supabase
        .from('web_offers')
        .select('*')
        .eq('id', id)
        .eq('is_active', true)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          setNotFound(true);
        }
        throw error;
      }

      setOffer(data);
    } catch (error) {
      console.error('Error fetching offer:', error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      open: t.filterOpen,
      won: t.filterWon,
      abandoned: t.filterAbandoned
    };
    return labels[status as keyof typeof labels] || status;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      open: 'bg-green-500',
      won: 'bg-blue-500',
      abandoned: 'bg-gray-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  // Build unified media array (images + videos)
  const getAllMedia = () => {
    const media: Array<{ type: 'image' | 'video' | 'audio'; url: string }> = [];
    
    // Add main image first
    if (offer?.main_image) {
      media.push({ type: 'image', url: offer.main_image });
    }
    
    // Add secondary images
    if (offer?.secondary_image_1) {
      media.push({ type: 'image', url: offer.secondary_image_1 });
    }
    if (offer?.secondary_image_2) {
      media.push({ type: 'image', url: offer.secondary_image_2 });
    }
    
    // Add videos
    if (offer?.main_video) {
      const isAudio = offer.main_video.toLowerCase().endsWith('.mp3') || 
                     offer.main_video.toLowerCase().endsWith('.m4a') ||
                     offer.main_video.toLowerCase().includes('audio');
      media.push({ type: isAudio ? 'audio' : 'video', url: offer.main_video });
    }
    if (offer?.secondary_video_1) {
      const isAudio = offer.secondary_video_1.toLowerCase().endsWith('.mp3') || 
                     offer.secondary_video_1.toLowerCase().endsWith('.m4a') ||
                     offer.secondary_video_1.toLowerCase().includes('audio');
      media.push({ type: isAudio ? 'audio' : 'video', url: offer.secondary_video_1 });
    }
    if (offer?.secondary_video_2) {
      const isAudio = offer.secondary_video_2.toLowerCase().endsWith('.mp3') || 
                     offer.secondary_video_2.toLowerCase().endsWith('.m4a') ||
                     offer.secondary_video_2.toLowerCase().includes('audio');
      media.push({ type: isAudio ? 'audio' : 'video', url: offer.secondary_video_2 });
    }
    
    return media;
  };

  const nextMedia = () => {
    const media = getAllMedia();
    setCurrentMediaIndex((prev) => (prev + 1) % media.length);
  };

  const prevMedia = () => {
    const media = getAllMedia();
    setCurrentMediaIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  // Cerrar fullscreen con Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    if (isFullscreen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-slate-900">
        <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (notFound || !offer) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-slate-900 text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">{t.projectNotFound}</h2>
          <Link to={currentLanguage === 'pl' ? '/projekty' : '/projects'} className="text-amber-400 hover:text-amber-300">
            {t.backToProjects}
          </Link>
        </div>
      </div>
    );
  }

  const allMedia = getAllMedia();

  return (
    <div className="min-h-screen pt-24 bg-white">
      {/* Hero Header */}
      <div className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10" />
        <img
          src={offer.main_image || '/images/imagen2.jpg'}
          alt={offer.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 z-20 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to={currentLanguage === 'pl' ? '/projekty' : '/projects'}
              className="inline-flex items-center text-gray-300 hover:text-amber-400 mb-6 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              {t.backToProjects}
            </Link>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              {offer.is_featured && (
                <span className="px-4 py-2 rounded-full text-sm font-semibold bg-amber-500 text-white flex items-center gap-2">
                        <Star size={14} fill="currentColor" />
                        {t.featured}
                      </span>
              )}
              <span className={`px-4 py-2 rounded-full text-sm font-semibold text-white ${getStatusColor(offer.status)}`}>
                {getStatusLabel(offer.status)}
              </span>
              {getTranslatedContent(offer, 'category', currentLanguage) && (
                <span className="px-4 py-2 rounded-full text-sm font-semibold bg-amber-500 text-white flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  {getTranslatedContent(offer, 'category', currentLanguage)}
                </span>
              )}
              {offer.location && (
                <span className="px-4 py-2 rounded-full text-sm font-semibold bg-slate-700/80 text-white flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {offer.location}
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {getTranslatedContent(offer, 'title', currentLanguage)}
            </h1>
            <div className="flex flex-wrap gap-6 text-gray-200">
              {offer.start_date && (
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-amber-500" />
                  {t.startDate} {new Date(offer.start_date).toLocaleDateString(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU', { 
                    year: 'numeric', 
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              )}
              {offer.end_date && (
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-amber-500" />
                  {t.endDate} {new Date(offer.end_date).toLocaleDateString(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU', { 
                    year: 'numeric', 
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              )}
              {offer.cost && (
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-amber-500" />
                  {new Intl.NumberFormat(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU', {
                    style: 'currency',
                    currency: offer.currency
                  }).format(offer.cost)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Unified Gallery (Images + Videos) - PRIMERO */}
            {allMedia.length > 0 && (
              <section className="w-full bg-white p-4 sm:p-6 md:p-8">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 sm:mb-6 flex items-center">
                  <ImageIcon className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-amber-500 flex-shrink-0" />
                  {t.gallery}
                </h2>
                
                {/* Main Media Display — contenedor fijo 16:9 para que imagen y video tengan el mismo tamaño */}
                <div className="relative bg-white overflow-hidden border border-slate-300 mb-3 sm:mb-4 aspect-video w-full">
                  {allMedia[currentMediaIndex] && (
                    <>
                      {allMedia[currentMediaIndex].type === 'image' ? (
                        <img
                          src={allMedia[currentMediaIndex].url}
                          alt={`Media ${currentMediaIndex + 1}`}
                          className="w-full h-full object-contain cursor-pointer bg-white"
                          onClick={() => allMedia[currentMediaIndex].type === 'image' && setIsFullscreen(true)}
                        />
                      ) : allMedia[currentMediaIndex].type === 'audio' ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 bg-white">
                          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                            <Video className="h-5 w-5 sm:h-6 sm:w-6 text-amber-500 flex-shrink-0" />
                            <span className="text-slate-900 font-semibold text-base sm:text-lg">Audio</span>
                          </div>
                          <audio
                            src={allMedia[currentMediaIndex].url}
                            controls
                            className="w-full max-w-md"
                          />
                        </div>
                      ) : (
                        <video
                          src={allMedia[currentMediaIndex].url}
                          controls
                          className="w-full h-full object-contain cursor-pointer bg-white"
                          onClick={() => allMedia[currentMediaIndex].type === 'video' && setIsFullscreen(true)}
                        />
                      )}
                    </>
                  )}
                  
                  {/* Botón Pantalla Completa (solo imagen o video, no audio) */}
                  {allMedia[currentMediaIndex] && allMedia[currentMediaIndex].type !== 'audio' && (
                    <button
                      onClick={() => setIsFullscreen(true)}
                      className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 p-2 sm:p-2.5 bg-black/60 hover:bg-black/80 text-white transition-all"
                      aria-label="Ver en pantalla completa"
                    >
                      <Maximize2 size={20} className="sm:w-5 sm:h-5" />
                    </button>
                  )}
                  
                  {/* Navigation Arrows */}
                  {allMedia.length > 1 && (
                    <>
                      <button
                        onClick={prevMedia}
                        className="absolute left-1 sm:left-2 md:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 md:p-3 bg-black/60 hover:bg-black/80 text-white transition-all z-10 touch-manipulation"
                        aria-label="Anterior"
                      >
                        <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
                      </button>
                      <button
                        onClick={nextMedia}
                        className="absolute right-1 sm:right-2 md:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 md:p-3 bg-black/60 hover:bg-black/80 text-white rounded-full transition-all z-10 touch-manipulation"
                        aria-label="Siguiente"
                      >
                        <ChevronRight size={20} className="sm:w-6 sm:h-6" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail Grid - responsive */}
                {allMedia.length > 1 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-1.5 sm:gap-2">
                    {allMedia.map((media, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentMediaIndex(index)}
                        className={`relative aspect-video overflow-hidden border-2 transition-all min-w-0 touch-manipulation ${
                          currentMediaIndex === index
                            ? 'border-amber-500 ring-2 ring-amber-500/50'
                            : 'border-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {media.type === 'image' ? (
                          <img
                            src={media.url}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        ) : media.type === 'video' ? (
                          <video
                            src={media.url}
                            muted
                            preload="auto"
                            playsInline
                            className="w-full h-full object-cover pointer-events-none"
                            onLoadedData={(e) => { e.currentTarget.currentTime = 0.1; }}
                          />
                        ) : (
                          <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                            <Video 
                              size={16} 
                              className={`sm:w-5 sm:h-5 ${currentMediaIndex === index ? 'text-amber-500' : 'text-slate-500'}`} 
                            />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
                
                {/* Media Counter */}
                {allMedia.length > 1 && (
                  <div className="text-center mt-2 sm:mt-4 text-slate-600 text-xs sm:text-sm">
                    {currentMediaIndex + 1} / {allMedia.length}
                  </div>
                )}
              </section>
            )}

            {/* Modal Pantalla Completa — clic fuera o Escape para cerrar */}
            {isFullscreen && allMedia[currentMediaIndex] && (
              <div
                className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-2 sm:p-4 md:p-6"
                onClick={() => setIsFullscreen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Vista en pantalla completa"
              >
                <button
                  onClick={(e) => { e.stopPropagation(); setIsFullscreen(false); }}
                      className="absolute top-3 right-3 sm:top-4 sm:right-4 z-[102] min-w-[44px] min-h-[44px] flex items-center justify-center p-2 sm:p-3 bg-white/10 hover:bg-white/20 text-white transition-all touch-manipulation"
                  aria-label="Cerrar"
                >
                  <X className="w-6 h-6 sm:w-7 sm:h-7" />
                </button>
                <div className="relative flex items-center justify-center max-w-full max-h-full" onClick={(e) => e.stopPropagation()}>
                  {allMedia[currentMediaIndex].type === 'image' ? (
                    <img
                      src={allMedia[currentMediaIndex].url}
                      alt={`Media ${currentMediaIndex + 1}`}
                      className="max-w-full max-h-[calc(100vh-8rem)] sm:max-h-[calc(100vh-6rem)] w-auto h-auto object-contain"
                    />
                  ) : allMedia[currentMediaIndex].type === 'video' ? (
                    <video
                      src={allMedia[currentMediaIndex].url}
                      controls
                      autoPlay
                      className="max-w-full max-h-[calc(100vh-8rem)] sm:max-h-[calc(100vh-6rem)] w-auto object-contain rounded"
                    />
                  ) : null}
                </div>
                {allMedia.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); prevMedia(); }}
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center p-2 sm:p-3 bg-white/10 hover:bg-white/20 text-white z-[102] touch-manipulation"
                      aria-label="Anterior"
                    >
                      <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); nextMedia(); }}
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center p-2 sm:p-3 bg-white/10 hover:bg-white/20 text-white z-[102] touch-manipulation"
                      aria-label="Siguiente"
                    >
                      <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
                    </button>
                  </>
                )}
                <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-sm z-[102] pointer-events-none">
                  {currentMediaIndex + 1} / {allMedia.length}
                </div>
              </div>
            )}

            {/* Description - Mejorado */}
            {getTranslatedContent(offer, 'description', currentLanguage) && (
              <section className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 sm:p-8 md:p-10 border border-slate-200 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Tag className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.aboutOffer}</h2>
                    <p className="text-slate-500 text-sm">{t.projectHighlights}</p>
                  </div>
                </div>
                
                <div className="prose prose-lg max-w-none">
                  <div className="text-slate-700 leading-relaxed text-base sm:text-lg whitespace-pre-line">
                    {getTranslatedContent(offer, 'description', currentLanguage)}
                  </div>
                </div>

                {/* Key Info Pills */}
                <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-slate-200">
                  {offer.location && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm font-medium">
                      <MapPin className="h-4 w-4" />
                      {offer.location}
                    </div>
                  )}
                  {getTranslatedContent(offer, 'category', currentLanguage) && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                      <Tag className="h-4 w-4" />
                      {getTranslatedContent(offer, 'category', currentLanguage)}
                    </div>
                  )}
                  {offer.is_featured && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                      <Star className="h-4 w-4" fill="currentColor" />
                      {t.featured}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Offer Stats */}
            <section className="bg-white p-4 sm:p-6 md:p-8 border border-slate-300">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 sm:mb-6">{t.offerDetails}</h2>
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                {offer.cost && (
                  <div className="bg-slate-50 p-4 sm:p-6 border border-slate-200">
                    <div className="flex items-center gap-3 mb-2">
                      <DollarSign className="h-6 w-6 text-amber-500" />
                      <span className="text-slate-600 text-sm">{t.cost}</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">
                      {new Intl.NumberFormat(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU', {
                        style: 'currency',
                        currency: offer.currency
                      }).format(offer.cost)}
                    </p>
                  </div>
                )}

                <div className="bg-slate-50 p-4 sm:p-6 border border-slate-200">
                  <div className="flex items-center gap-3 mb-2">
                    <BarChart3 className="h-6 w-6 text-amber-500" />
                    <span className="text-slate-600 text-sm">{t.stateLabel}</span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">
                    {getStatusLabel(offer.status)}
                  </p>
                </div>

                {offer.can_fix && (
                  <div className="bg-slate-50 p-4 sm:p-6 border border-slate-200">
                    <div className="flex items-center gap-3 mb-2">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                      <span className="text-slate-600 text-sm">{t.availability}</span>
                    </div>
                    <p className="text-xl font-semibold text-green-600">
                      ✓ {t.canFix}
                    </p>
                  </div>
                )}

                {offer.start_date && (
                  <div className="bg-slate-50 p-4 sm:p-6 border border-slate-200">
                    <div className="flex items-center gap-3 mb-2">
                      <Calendar className="h-6 w-6 text-amber-500" />
                      <span className="text-slate-600 text-sm">{t.startDateLabel}</span>
                    </div>
                    <p className="text-xl font-semibold text-slate-900">
                      {new Date(offer.start_date).toLocaleDateString(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU', { 
                        year: 'numeric', 
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                )}

                {offer.end_date && (
                  <div className="bg-slate-50 p-4 sm:p-6 border border-slate-200">
                    <div className="flex items-center gap-3 mb-2">
                      <Calendar className="h-6 w-6 text-amber-500" />
                      <span className="text-slate-600 text-sm">{t.endDateLabel}</span>
                    </div>
                    <p className="text-xl font-semibold text-slate-900">
                      {new Date(offer.end_date).toLocaleDateString(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU', { 
                        year: 'numeric', 
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                )}

                {offer.location && (
                  <div className="bg-slate-50 p-4 sm:p-6 border border-slate-200">
                    <div className="flex items-center gap-3 mb-2">
                      <MapPin className="h-6 w-6 text-amber-500" />
                      <span className="text-slate-600 text-sm">{t.locationLabel}</span>
                    </div>
                    <p className="text-xl font-semibold text-slate-900">
                      {offer.location}
                    </p>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Info Card */}
              <div className="bg-white p-4 sm:p-6 border border-amber-500/30 shadow-lg">
                {offer.cost ? (
                  <>
                    <p className="text-slate-600 text-sm mb-1">{t.offerCost}</p>
                    <div className="text-3xl font-bold text-slate-900 mb-6">
                      {new Intl.NumberFormat(currentLanguage === 'pl' ? 'pl-PL' : currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'ru-RU', {
                        style: 'currency',
                        currency: offer.currency
                      }).format(offer.cost)}
                    </div>
                  </>
                ) : (
                  <p className="text-slate-600 text-sm mb-6">{t.consultPrice}</p>
                )}
                <button
                  onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold transition-all duration-300 shadow-lg hover:shadow-amber-500/25 mb-3"
                >
                  {t.consultOffer}
                </button>
                <Link
                  to={currentLanguage === 'pl' ? '/kontakt' : '/contact'}
                  className="block w-full text-center py-3 border border-amber-500/60 text-amber-500 font-semibold hover:bg-amber-500/10 transition-colors text-sm"
                >
                  {t.moreInfo}
                </Link>
              </div>

              {/* Contact Form Mini */}
              <div id="contact-form" className="bg-white p-4 sm:p-6 border border-slate-200 rounded-lg shadow-sm">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">{t.interestedInProject}</h3>
                <p className="text-slate-500 text-sm mb-4">{t.contactUsAboutProject}</p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
