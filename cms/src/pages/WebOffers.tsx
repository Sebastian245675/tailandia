import { useState, useEffect } from 'react'
import {
  Plus,
  Search,
  X,
  Image as ImageIcon,
  DollarSign,
  MapPin,
  Tag,
  Star,
  Edit,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useToast } from '@/components/Toast'
import { useLanguage } from '@/context/LanguageContext'
import ImageUpload from '@/components/ImageUpload'
import VideoUpload from '@/components/VideoUpload'
import { translateOfferFields } from '@/services/translationService'

interface SiteLanguage {
  id: string
  code: string
  name: string
  native_name: string
  is_active: boolean
  is_default: boolean
  flag_emoji: string
}

interface WebOffer {
  id: string
  title: string
  description?: string
  // Translation fields
  title_pl?: string
  title_en?: string
  title_es?: string
  title_ru?: string
  description_pl?: string
  description_en?: string
  description_es?: string
  description_ru?: string
  category_pl?: string
  category_en?: string
  category_es?: string
  category_ru?: string
  main_image: string
  secondary_image_1?: string
  secondary_image_2?: string
  main_video?: string
  secondary_video_1?: string
  secondary_video_2?: string
  cost?: number
  currency: string
  can_fix: boolean
  category?: string
  status: 'open' | 'won' | 'abandoned'
  start_date?: string
  end_date?: string
  location?: string
  features?: any
  is_featured: boolean
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export default function WebOffers() {
  const { t } = useLanguage()
  const toast = useToast()
  const [offers, setOffers] = useState<WebOffer[]>([])
  const [languages, setLanguages] = useState<SiteLanguage[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'won' | 'abandoned'>('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [translating, setTranslating] = useState(false)
  const [editingOffer, setEditingOffer] = useState<WebOffer | null>(null)
  const [activeLanguageTab, setActiveLanguageTab] = useState<string>('pl') // Default to Polish

  const [formData, setFormData] = useState<{
    translations: Record<string, { title: string; description: string; category: string }>
    main_image: string
    secondary_image_1: string
    secondary_image_2: string
    main_video: string
    secondary_video_1: string
    secondary_video_2: string
    cost: string
    currency: string
    can_fix: boolean
    status: 'open' | 'won' | 'abandoned'
    start_date: string
    end_date: string
    location: string
    is_featured: boolean
    order_index: number
    is_active: boolean
  }>({
    // Translations - dynamic based on languages
    translations: {} as Record<string, { title: string; description: string; category: string }>,
    main_image: '',
    secondary_image_1: '',
    secondary_image_2: '',
    main_video: '',
    secondary_video_1: '',
    secondary_video_2: '',
    cost: '',
    currency: 'USD',
    can_fix: false,
    status: 'open',
    start_date: '',
    end_date: '',
    location: '',
    is_featured: false,
    order_index: 0,
    is_active: true
  })

  useEffect(() => {
    fetchLanguages()
    fetchOffers()
  }, [])

  // Initialize translations when languages are loaded or when opening modal
  useEffect(() => {
    if (languages.length > 0) {
      const translations: Record<string, { title: string; description: string; category: string }> = {}
      languages.forEach(lang => {
        const code = lang.code.toLowerCase()
        // Preserve existing translations if editing, otherwise initialize empty
        translations[code] = formData.translations[code] || { title: '', description: '', category: '' }
      })
      // Only update if translations object is empty or incomplete
      if (Object.keys(formData.translations).length === 0 || 
          Object.keys(translations).length !== Object.keys(formData.translations).length) {
        setFormData(prev => ({ ...prev, translations }))
      }
    }
  }, [languages, showAddModal])

  const fetchLanguages = async () => {
    try {
      const { data, error } = await supabase
        .from('site_languages')
        .select('*')
        .eq('is_active', true)
        .order('is_default', { ascending: false })
        .order('name')

      if (error) throw error
      setLanguages(data || [])
      // Set default language tab
      const defaultLang = data?.find(l => l.is_default) || data?.[0]
      if (defaultLang) {
        setActiveLanguageTab(defaultLang.code)
      }
    } catch (error) {
      console.error('Error fetching languages:', error)
    }
  }

  const fetchOffers = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('web_offers')
        .select('*')
        .order('order_index', { ascending: true })
        .order('created_at', { ascending: false })

      if (error) throw error
      setOffers(data || [])
    } catch (error: any) {
      console.error('Error fetching offers:', error)
      toast.error(`Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      // Build translation fields dynamically
      const translationFields: Record<string, any> = {}
      languages.forEach(lang => {
        const code = lang.code.toLowerCase()
        const trans = formData.translations[code] || { title: '', description: '', category: '' }
        translationFields[`title_${code}`] = trans.title
        translationFields[`description_${code}`] = trans.description
        translationFields[`category_${code}`] = trans.category
      })

      // Use default language (usually Polish) for backward compatibility
      const defaultLang = languages.find(l => l.is_default) || languages[0]
      const defaultCode = defaultLang?.code.toLowerCase() || 'pl'
      const defaultTrans = formData.translations[defaultCode] || { title: '', description: '', category: '' }

      const offerData = {
        // Backward compatibility fields (use default language)
        title: defaultTrans.title,
        description: defaultTrans.description,
        category: defaultTrans.category,
        // Translation fields
        ...translationFields,
        // Other fields
        main_image: formData.main_image,
        secondary_image_1: formData.secondary_image_1 || null,
        secondary_image_2: formData.secondary_image_2 || null,
        main_video: formData.main_video || null,
        secondary_video_1: formData.secondary_video_1 || null,
        secondary_video_2: formData.secondary_video_2 || null,
        cost: formData.cost ? parseFloat(formData.cost) : null,
        currency: formData.currency,
        can_fix: formData.can_fix,
        status: formData.status,
        start_date: formData.start_date || null,
        end_date: formData.end_date || null,
        location: formData.location || null,
        is_featured: formData.is_featured,
        order_index: formData.order_index || 0,
        is_active: formData.is_active
      }

      if (editingOffer) {
        const { error } = await supabase
          .from('web_offers')
          .update(offerData)
          .eq('id', editingOffer.id)

        if (error) throw error
        toast.success('Oferta actualizada correctamente')
      } else {
        const { error } = await supabase
          .from('web_offers')
          .insert([offerData])

        if (error) throw error
        toast.success('Oferta creada correctamente')
      }

      setShowAddModal(false)
      setEditingOffer(null)
      resetForm()
      fetchOffers()
    } catch (error: any) {
      console.error('Error saving offer:', error)
      // Check if error is about missing columns
      if (error.message?.includes('column') || error.code === '42703' || error.code === '42P01') {
        toast.error('Error: Las columnas de video no existen en la base de datos. Ejecuta el script SQL: web_offers_videos_schema.sql')
      } else {
        toast.error(`Error: ${error.message || 'Error desconocido al guardar la oferta'}`)
      }
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (offer: WebOffer) => {
    setEditingOffer(offer)
    
    // Build translations object from offer data
    const translations: Record<string, { title: string; description: string; category: string }> = {}
    languages.forEach(lang => {
      const code = lang.code.toLowerCase()
      translations[code] = {
        title: (offer as any)[`title_${code}`] || offer.title || '',
        description: (offer as any)[`description_${code}`] || offer.description || '',
        category: (offer as any)[`category_${code}`] || offer.category || ''
      }
    })

    // Ensure status is one of the valid values - normalize the status
    let validStatus: 'open' | 'won' | 'abandoned' = 'open'
    const statusValue = String(offer.status || '').toLowerCase().trim()
    if (statusValue === 'open' || statusValue === 'won' || statusValue === 'abandoned') {
      validStatus = statusValue as 'open' | 'won' | 'abandoned'
    }

    setFormData({
      translations,
      main_image: offer.main_image,
      secondary_image_1: offer.secondary_image_1 || '',
      secondary_image_2: offer.secondary_image_2 || '',
      main_video: offer.main_video || '',
      secondary_video_1: offer.secondary_video_1 || '',
      secondary_video_2: offer.secondary_video_2 || '',
      cost: offer.cost?.toString() || '',
      currency: offer.currency,
      can_fix: offer.can_fix,
      status: validStatus,
      start_date: offer.start_date || '',
      end_date: offer.end_date || '',
      location: offer.location || '',
      is_featured: offer.is_featured,
      order_index: offer.order_index,
      is_active: offer.is_active
    })
    setShowAddModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta oferta?')) return

    try {
      const { error } = await supabase
        .from('web_offers')
        .delete()
        .eq('id', id)

      if (error) throw error
      toast.success('Oferta eliminada correctamente')
      fetchOffers()
    } catch (error: any) {
      toast.error(`Error: ${error.message}`)
    }
  }

  const toggleActive = async (offer: WebOffer) => {
    try {
      const { error } = await supabase
        .from('web_offers')
        .update({ is_active: !offer.is_active })
        .eq('id', offer.id)

      if (error) throw error
      toast.success(`Oferta ${!offer.is_active ? 'activada' : 'desactivada'}`)
      fetchOffers()
    } catch (error: any) {
      toast.error(`Error: ${error.message}`)
    }
  }

  const resetForm = () => {
    // Initialize translations for all active languages
    const translations: Record<string, { title: string; description: string; category: string }> = {}
    languages.forEach(lang => {
      translations[lang.code.toLowerCase()] = { title: '', description: '', category: '' }
    })

    setFormData({
      translations,
      main_image: '',
      secondary_image_1: '',
      secondary_image_2: '',
      main_video: '',
      secondary_video_1: '',
      secondary_video_2: '',
      cost: '',
      currency: 'USD',
      can_fix: false,
      status: 'open',
      start_date: '',
      end_date: '',
      location: '',
      is_featured: false,
      order_index: 0,
      is_active: true
    })
    // Reset to default language tab
    const defaultLang = languages.find(l => l.is_default) || languages[0]
    if (defaultLang) {
      setActiveLanguageTab(defaultLang.code)
    }
  }

  const filteredOffers = offers.filter(offer => {
    const matchesSearch = !searchTerm ||
      offer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.location?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || offer.status === filterStatus
    
    return matchesSearch && matchesStatus
  })

  const statusColors = {
    open: 'bg-green-100 text-green-700',
    won: 'bg-blue-100 text-blue-700',
    abandoned: 'bg-gray-100 text-gray-700'
  }

  const statusLabels = {
    all: t('all') || 'Todo',
    open: t('open_status') || 'Abierto',
    won: t('won_status') || 'Ganado',
    abandoned: t('abandoned_status') || 'Abandonado'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <toast.ToastContainer />

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Ofertas de la Web</h1>
              <p className="text-gray-600 mt-1">Gestiona las ofertas que se muestran en el sitio web</p>
            </div>
            <button
              onClick={() => {
                resetForm()
                setEditingOffer(null)
                // Ensure translations are initialized before opening modal
                if (languages.length > 0) {
                  const translations: Record<string, { title: string; description: string; category: string }> = {}
                  languages.forEach(lang => {
                    translations[lang.code.toLowerCase()] = { title: '', description: '', category: '' }
                  })
                  setFormData(prev => ({ ...prev, translations }))
                }
                setShowAddModal(true)
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus size={18} />
              {t('new_offer')}
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Status Filters */}
            <div className="flex items-center gap-2">
              {(['all', 'open', 'won', 'abandoned'] as const).map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    filterStatus === status
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {statusLabels[status]}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder={t('search_offers')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 py-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-500">Cargando ofertas...</p>
          </div>
        ) : filteredOffers.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <p className="text-gray-500">{t('no_offers')} {filterStatus !== 'all' ? `${t('no_offers_with_status')} "${statusLabels[filterStatus]}"` : ''}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOffers.map(offer => (
              <div
                key={offer.id}
                className={`bg-white rounded-lg border-2 overflow-hidden transition-all ${
                  offer.is_featured ? 'border-amber-400 shadow-lg' : 'border-gray-200'
                } ${!offer.is_active ? 'opacity-60' : ''}`}
              >
                {/* Image */}
                <div className="relative h-48 bg-gray-200">
                  {offer.main_image ? (
                    <img
                      src={offer.main_image}
                      alt={offer.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="text-gray-400" size={48} />
                    </div>
                  )}
                  {offer.is_featured && (
                    <div className="absolute top-2 right-2 bg-amber-400 text-white px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                      <Star size={12} fill="currentColor" />
                      {t('featured')}
                    </div>
                  )}
                  {!offer.is_active && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-3 py-1 rounded text-sm font-medium">{t('inactive')}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 text-lg line-clamp-2">{offer.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[offer.status]}`}>
                      {statusLabels[offer.status]}
                    </span>
                  </div>

                  {offer.description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{offer.description}</p>
                  )}

                  <div className="space-y-2 mb-4">
                    {offer.cost && (
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign size={16} className="text-gray-400" />
                        <span className="font-semibold text-gray-900">
                          {new Intl.NumberFormat('es-ES', {
                            style: 'currency',
                            currency: offer.currency
                          }).format(offer.cost)}
                        </span>
                      </div>
                    )}
                    {offer.location && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={16} className="text-gray-400" />
                        <span>{offer.location}</span>
                      </div>
                    )}
                    {offer.category && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Tag size={16} className="text-gray-400" />
                        <span>{offer.category}</span>
                      </div>
                    )}
                    {offer.can_fix && (
                      <div className="text-xs text-blue-600 font-medium">✓ {t('can_fix')}</div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-4 border-t">
                    <button
                      onClick={() => handleEdit(offer)}
                      className="flex-1 px-3 py-2 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 text-sm font-medium flex items-center justify-center gap-2"
                    >
                      <Edit size={14} />
                      {t('edit')}
                    </button>
                    <button
                      onClick={() => toggleActive(offer)}
                      className="px-3 py-2 bg-gray-50 text-gray-700 rounded-md hover:bg-gray-100"
                      title={offer.is_active ? t('deactivate') : t('activate')}
                    >
                      {offer.is_active ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                    <button
                      onClick={() => handleDelete(offer.id)}
                      className="px-3 py-2 bg-red-50 text-red-700 rounded-md hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => {
              setShowAddModal(false)
              setEditingOffer(null)
              resetForm()
            }} />

            <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingOffer ? t('edit_offer') : t('new_offer')}
                </h2>
                <button
                  onClick={() => {
                    setShowAddModal(false)
                    setEditingOffer(null)
                    resetForm()
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Language Tabs for Translations */}
                {languages.length > 0 && (
                  <div className="border-b border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex gap-2 overflow-x-auto flex-1">
                        {languages.map(lang => (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => setActiveLanguageTab(lang.code)}
                            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                              activeLanguageTab === lang.code
                                ? 'border-blue-500 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                          >
                            <span className="mr-2">{lang.flag_emoji}</span>
                            {lang.native_name}
                          </button>
                        ))}
                      </div>
                      {/* Auto-translate buttons */}
                      <div className="flex items-center gap-2">
                        {/* Translate current language */}
                        {(() => {
                          const defaultLang = languages.find(l => l.is_default) || languages[0]
                          const currentLangCode = activeLanguageTab.toLowerCase()
                          const defaultLangCode = defaultLang?.code.toLowerCase() || 'pl'
                          const currentTrans = formData.translations[currentLangCode] || { title: '', description: '', category: '' }
                          const defaultTrans = formData.translations[defaultLangCode] || { title: '', description: '', category: '' }
                          
                          // Show translate button if:
                          // 1. Not on default language tab
                          // 2. Default language has content
                          // 3. Current language is empty or different from default
                          const shouldShowTranslate = 
                            currentLangCode !== defaultLangCode &&
                            (defaultTrans.title || defaultTrans.description || defaultTrans.category) &&
                            (!currentTrans.title || !currentTrans.description || !currentTrans.category)
                          
                          if (!shouldShowTranslate) return null
                          
                          return (
                            <button
                              type="button"
                              onClick={async () => {
                                setTranslating(true)
                                try {
                                  const defaultLang = languages.find(l => l.is_default) || languages[0]
                                  const defaultCode = defaultLang?.code.toLowerCase() || 'pl'
                                  const sourceTexts = formData.translations[defaultCode] || {
                                    title: formData.translations[currentLangCode]?.title || '',
                                    description: formData.translations[currentLangCode]?.description || '',
                                    category: formData.translations[currentLangCode]?.category || ''
                                  }
                                  
                                  console.log('🎯 Translating single language:', {
                                    currentLangCode,
                                    defaultCode,
                                    sourceTexts
                                  })
                                  
                                  if (!sourceTexts.title && !sourceTexts.description && !sourceTexts.category) {
                                    toast.error('Completa al menos el título en el idioma por defecto primero')
                                    return
                                  }
                                  
                                  const translations = await translateOfferFields(
                                    sourceTexts,
                                    defaultCode,
                                    [currentLangCode]
                                  )
                                  
                                  console.log('📦 Single translation received:', translations)
                                  
                                  const translated = translations[currentLangCode]
                                  if (translated) {
                                    console.log('📝 Updating form data for', currentLangCode, ':', translated)
                                    setFormData(prev => ({
                                      ...prev,
                                      translations: {
                                        ...prev.translations,
                                        [currentLangCode]: {
                                          title: translated.title || '',
                                          description: translated.description || '',
                                          category: translated.category || ''
                                        }
                                      }
                                    }))
                                    console.log('✅ Single translation updated')
                                    toast.success(`Traducción completada para ${languages.find(l => l.code.toLowerCase() === currentLangCode)?.native_name || currentLangCode}`)
                                  } else {
                                    console.warn('⚠️ No translation received for', currentLangCode)
                                    toast.error('No se recibió traducción')
                                  }
                                } catch (error: any) {
                                  console.error('❌ Translation error:', error)
                                  toast.error(`Error al traducir: ${error.message}`)
                                } finally {
                                  setTranslating(false)
                                }
                              }}
                              disabled={translating}
                              className="px-3 py-1.5 text-xs bg-green-50 text-green-700 border border-green-200 rounded-md hover:bg-green-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
                            >
                              {translating ? (
                                <>
                                  <div className="w-3 h-3 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
                                  {t('translating')}
                                </>
                              ) : (
                                <>
                                  🌐 {t('translate_this_language')}
                                </>
                              )}
                            </button>
                          )
                        })()}
                        
                        {/* Translate all languages */}
                        {(() => {
                          const defaultLang = languages.find(l => l.is_default) || languages[0]
                          const defaultLangCode = defaultLang?.code.toLowerCase() || 'pl'
                          const defaultTrans = formData.translations[defaultLangCode] || { title: '', description: '', category: '' }
                          
                          // Show "translate all" button if default language has content
                          const hasDefaultContent = defaultTrans.title || defaultTrans.description || defaultTrans.category
                          
                          // Always show if there's content in default language (user can retranslate if needed)
                          if (!hasDefaultContent) return null
                          
                          return (
                            <button
                              type="button"
                              onClick={async () => {
                                const defaultLang = languages.find(l => l.is_default) || languages[0]
                                const defaultCode = defaultLang?.code.toLowerCase() || 'pl'
                                const sourceTexts = formData.translations[defaultCode] || { title: '', description: '', category: '' }
                                
                                if (!sourceTexts.title && !sourceTexts.description && !sourceTexts.category) {
                                  toast.error(t('complete_title_first'))
                                  return
                                }
                                
                                // Detect the actual language of the source text
                                // Use a simple detection to determine if text is in a different language than default
                                const sampleText = (sourceTexts.title || sourceTexts.description || sourceTexts.category || '').toLowerCase()
                                
                                // Check for Spanish
                                const spanishWords = ['el', 'la', 'de', 'que', 'y', 'es', 'en', 'un', 'una', 'por', 'con', 'para', 'este', 'producto', 'ideal', 'comercial', 'prueba']
                                const isSpanish = spanishWords.some(word => sampleText.includes(word))
                                
                                // Check for English
                                const englishWords = ['the', 'and', 'is', 'in', 'to', 'of', 'a', 'that', 'it', 'with', 'for', 'as', 'was', 'on', 'are', 'test', 'try', 'proof', 'means', 'of']
                                const isEnglish = englishWords.some(word => sampleText.includes(word))
                                
                                // Check for Polish characters
                                const hasPolishChars = /[ąćęłńóśźż]/i.test(sourceTexts.title || sourceTexts.description || sourceTexts.category || '')
                                const isPolish = hasPolishChars || ['i', 'w', 'na', 'z', 'do', 'że', 'się', 'nie', 'od', 'po', 'za', 'przez', 'dla', 'przy', 'nad', 'ten', 'produkt', 'jest'].some(word => sampleText.includes(word))
                                
                                // Determine detected language
                                let detectedLang = defaultCode
                                if (isSpanish && defaultCode !== 'es') detectedLang = 'es'
                                else if (isEnglish && defaultCode !== 'en') detectedLang = 'en'
                                else if (isPolish && defaultCode !== 'pl') detectedLang = 'pl'
                                
                                // Get all target languages
                                // Include default language if text is detected as a different language
                                let targetLangs = languages
                                  .filter(l => {
                                    const langCode = l.code.toLowerCase()
                                    // If detected language is different from default, include all languages (including default)
                                    if (detectedLang !== defaultCode) {
                                      return true // Include all languages
                                    }
                                    // Otherwise, exclude default language
                                    return langCode !== defaultCode
                                  })
                                  .map(l => l.code.toLowerCase())
                                
                                if (targetLangs.length === 0) {
                                  toast.info('No hay otros idiomas para traducir')
                                  return
                                }
                                
                                // Check if there are existing translations
                                const hasExistingTranslations = targetLangs.some(langCode => {
                                  const trans = formData.translations[langCode] || { title: '', description: '', category: '' }
                                  return trans.title || trans.description || trans.category
                                })
                                
                                if (hasExistingTranslations) {
                                  if (!confirm(t('overwrite_translations'))) {
                                    return
                                  }
                                } else {
                                  if (!confirm(`${t('translate_automatically')} ${targetLangs.length} ${t('languages_question')}`)) {
                                    return
                                  }
                                }
                                
                                setTranslating(true)
                                try {
                                  console.log('🎯 Starting translation:', {
                                    sourceTexts: {
                                      title: sourceTexts.title,
                                      description: sourceTexts.description,
                                      category: sourceTexts.category
                                    },
                                    defaultCode,
                                    targetLangs,
                                    currentTranslations: formData.translations
                                  })
                                  
                                  // Verify source texts are not empty
                                  if (!sourceTexts.title && !sourceTexts.description && !sourceTexts.category) {
                                    console.error('❌ Source texts are empty!')
                                    toast.error('Completa al menos el título en el idioma por defecto primero')
                                    return
                                  }
                                  
                                  toast.info(`${t('translating_to_languages')} ${targetLangs.length} ${t('languages_ellipsis')}`)
                                  
                                  const translations = await translateOfferFields(
                                    sourceTexts,
                                    defaultCode,
                                    targetLangs
                                  )
                                  
                                  console.log('📦 Received translations:', translations)
                                  console.log('📦 Full translations object:', JSON.stringify(translations, null, 2))
                                  
                                  // Update form data with all translations
                                  const updatedTranslations = { ...formData.translations }
                                  Object.keys(translations).forEach(langCode => {
                                    const translated = translations[langCode]
                                    console.log(`📝 Updating ${langCode}:`, {
                                      original: formData.translations[langCode],
                                      translated: translated,
                                      title: translated.title,
                                      titleLength: translated.title?.length,
                                      description: translated.description,
                                      category: translated.category
                                    })
                                    
                                    // Ensure we create a new object for each language
                                    updatedTranslations[langCode] = {
                                      ...(formData.translations[langCode] || {}),
                                      title: translated.title || '',
                                      description: translated.description || '',
                                      category: translated.category || ''
                                    }
                                    
                                    console.log(`✅ Updated ${langCode} translation:`, updatedTranslations[langCode])
                                  })
                                  
                                  console.log('💾 Updated translations object:', updatedTranslations)
                                  console.log('💾 Updated translations JSON:', JSON.stringify(updatedTranslations, null, 2))
                                  
                                  // Create a completely new object to force React to detect the change
                                  const newFormData = {
                                    ...formData,
                                    translations: { ...updatedTranslations }
                                  }
                                  
                                  console.log('🔄 Setting new formData state:', {
                                    ...newFormData,
                                    translations: newFormData.translations
                                  })
                                  
                                  // Log specific title values for each language
                                  Object.keys(newFormData.translations).forEach(lang => {
                                    console.log(`🔍 Title for ${lang}:`, newFormData.translations[lang]?.title)
                                  })
                                  
                                  setFormData(newFormData)
                                  
                                  // Force a re-render by updating state again after a tiny delay
                                  setTimeout(() => {
                                    setFormData(prev => ({
                                      ...prev,
                                      translations: { ...prev.translations }
                                    }))
                                  }, 100)
                                  
                                  // Verify the update worked
                                  setTimeout(() => {
                                    console.log('🔍 Verifying state after update...')
                                    // Force component to check current state
                                  }, 200)
                                  
                                  console.log('✅ State updated successfully')
                                  
                                  toast.success(`✅ Traducción completada para ${targetLangs.length} idioma(s)`)
                                } catch (error: any) {
                                  console.error('❌ Translation error:', error)
                                  toast.error(`Error al traducir: ${error.message}`)
                                } finally {
                                  setTranslating(false)
                                }
                              }}
                              disabled={translating}
                              className="px-3 py-1.5 text-xs bg-blue-50 text-blue-700 border border-blue-200 rounded-md hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
                            >
                              {translating ? (
                                <>
                                  <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                                  {t('translating_all')}
                                </>
                              ) : (
                                <>
                                  🌍 {t('translate_all_languages')}
                                </>
                              )}
                            </button>
                          )
                        })()}
                      </div>
                    </div>
                  </div>
                )}

                {/* Title - Dynamic by language */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('offer_title')} <span className="text-red-500">*</span>
                    {languages.length > 0 && (
                      <span className="text-xs text-gray-500 ml-2">
                        ({languages.find(l => l.code === activeLanguageTab)?.native_name || activeLanguageTab})
                      </span>
                    )}
                  </label>
                  <input
                    type="text"
                    key={`title-${activeLanguageTab}-${formData.translations[activeLanguageTab.toLowerCase()]?.title || ''}-${Date.now()}`}
                    value={formData.translations[activeLanguageTab.toLowerCase()]?.title || ''}
                    onChange={(e) => {
                      const langCode = activeLanguageTab.toLowerCase()
                      console.log('📝 Title onChange:', {
                        langCode,
                        newValue: e.target.value,
                        currentValue: formData.translations[langCode]?.title
                      })
                      setFormData({
                        ...formData,
                        translations: {
                          ...formData.translations,
                          [langCode]: {
                            ...formData.translations[langCode],
                            title: e.target.value
                          }
                        }
                      })
                    }}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    required
                  />
                  {/* Debug info for title */}
                  {process.env.NODE_ENV === 'development' && (
                    <p className="text-xs text-gray-400 mt-1">
                      Debug: {formData.translations[activeLanguageTab.toLowerCase()]?.title || '(vacío)'}
                    </p>
                  )}
                </div>

                {/* Description - Dynamic by language */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('offer_description')}
                    {languages.length > 0 && (
                      <span className="text-xs text-gray-500 ml-2">
                        ({languages.find(l => l.code === activeLanguageTab)?.native_name || activeLanguageTab})
                      </span>
                    )}
                  </label>
                  <textarea
                    key={`description-${activeLanguageTab}-${formData.translations[activeLanguageTab.toLowerCase()]?.description || ''}`}
                    value={formData.translations[activeLanguageTab.toLowerCase()]?.description || ''}
                    onChange={(e) => {
                      const langCode = activeLanguageTab.toLowerCase()
                      setFormData({
                        ...formData,
                        translations: {
                          ...formData.translations,
                          [langCode]: {
                            ...formData.translations[langCode],
                            description: e.target.value
                          }
                        }
                      })
                    }}
                    rows={4}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>

                {/* Images */}
                <div className="space-y-6">
                  <div>
                    <ImageUpload
                      label={t('main_image')}
                      required
                      currentImage={formData.main_image}
                      onUploadComplete={(url) => setFormData({ ...formData, main_image: url })}
                      bucketName="hola"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <ImageUpload
                        label={`${t('secondary_image')} 1`}
                        currentImage={formData.secondary_image_1}
                        onUploadComplete={(url) => setFormData({ ...formData, secondary_image_1: url })}
                        bucketName="hola"
                      />
                    </div>
                    <div>
                      <ImageUpload
                        label={`${t('secondary_image')} 2`}
                        currentImage={formData.secondary_image_2}
                        onUploadComplete={(url) => setFormData({ ...formData, secondary_image_2: url })}
                        bucketName="hola"
                      />
                    </div>
                  </div>
                </div>

                {/* Videos */}
                <div className="space-y-6">
                  <div>
                    <VideoUpload
                      label="Video Principal"
                      currentVideo={formData.main_video}
                      onUploadComplete={(url) => setFormData({ ...formData, main_video: url })}
                      bucketName="hola"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <VideoUpload
                        label="Video Secundario 1"
                        currentVideo={formData.secondary_video_1}
                        onUploadComplete={(url) => setFormData({ ...formData, secondary_video_1: url })}
                        bucketName="hola"
                      />
                    </div>
                    <div>
                      <VideoUpload
                        label="Video Secundario 2"
                        currentVideo={formData.secondary_video_2}
                        onUploadComplete={(url) => setFormData({ ...formData, secondary_video_2: url })}
                        bucketName="hola"
                      />
                    </div>
                  </div>
                </div>

                {/* Cost and Currency */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Costo
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.cost}
                      onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Moneda
                    </label>
                    <select
                      value={formData.currency}
                      onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="PLN">PLN</option>
                      <option value="THB">THB</option>
                    </select>
                  </div>
                </div>

                {/* Category, Location, Status */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('category')}
                      {languages.length > 0 && (
                        <span className="text-xs text-gray-500 ml-2">
                          ({languages.find(l => l.code === activeLanguageTab)?.native_name || activeLanguageTab})
                        </span>
                      )}
                    </label>
                    <input
                      type="text"
                      key={`category-${activeLanguageTab}-${formData.translations[activeLanguageTab.toLowerCase()]?.category || ''}`}
                      value={formData.translations[activeLanguageTab.toLowerCase()]?.category || ''}
                      onChange={(e) => {
                        const langCode = activeLanguageTab.toLowerCase()
                        setFormData({
                          ...formData,
                          translations: {
                            ...formData.translations,
                            [langCode]: {
                              ...formData.translations[langCode],
                              category: e.target.value
                            }
                          }
                        })
                      }}
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                      placeholder="Residencial, Comercial..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('location')}
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                      placeholder="Phuket, Bangkok..."
                    />
                  </div>
                  <div>
                    <label htmlFor="status-select" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('status')}
                    </label>
                    <select
                      id="status-select"
                      key={`status-select-${editingOffer?.id || 'new'}-${formData.status}`}
                      value={formData.status || 'open'}
                      onChange={(e) => {
                        const newStatus = e.target.value as 'open' | 'won' | 'abandoned'
                        if (['open', 'won', 'abandoned'].includes(newStatus)) {
                          setFormData({ ...formData, status: newStatus })
                        }
                      }}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none cursor-pointer"
                      style={{ 
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 0.75rem center',
                        paddingRight: '2.5rem'
                      }}
                    >
                      <option value="open">{t('open_status')}</option>
                      <option value="won">{t('won_status')}</option>
                      <option value="abandoned">{t('abandoned_status')}</option>
                    </select>
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('start_date')}
                    </label>
                    <input
                      type="date"
                      value={formData.start_date}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha de Fin (si aplica)
                    </label>
                    <input
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                </div>

                {/* Checkboxes */}
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.can_fix}
                      onChange={(e) => setFormData({ ...formData, can_fix: e.target.checked })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">{t('can_fix_checkbox')}</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.is_featured}
                      onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">{t('featured_checkbox')}</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.is_active}
                      onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">{t('active_checkbox')}</span>
                  </label>
                </div>

                {/* Order Index */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('display_order')}
                  </label>
                  <input
                    type="number"
                    value={formData.order_index}
                    onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) || 0 })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">{t('display_order_hint')}</p>
                </div>

                {/* Submit */}
                <div className="flex gap-3 pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false)
                      setEditingOffer(null)
                      resetForm()
                    }}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {saving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t('saving')}
                      </>
                    ) : (
                      <>
                        {editingOffer ? t('update_offer_button') : t('create_offer')}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
