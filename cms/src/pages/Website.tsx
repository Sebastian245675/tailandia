import { useState, useEffect } from 'react'
import { 
  Globe, 
  Eye, 
  Type, 
  Tag,
  BarChart3,
  X,
  RefreshCw
} from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useToast } from '@/components/Toast'
import { useLanguage } from '@/context/LanguageContext'
import WebOffers from './WebOffers'
import Metrics from './Metrics'
import ContentManagement from './ContentManagement'
import ImageUpload from '@/components/ImageUpload'

export default function Website() {
  const { t } = useLanguage()
  const toast = useToast()
  const [activeTab, setActiveTab] = useState<'overview' | 'offers' | 'metrics' | 'content' | 'configuration'>('overview')
  const [landingLogoUrl, setLandingLogoUrl] = useState<string>('')
  const [landingLogoEnabled, setLandingLogoEnabled] = useState<boolean>(true)
  const [loadingLogo, setLoadingLogo] = useState(false)
  const [savingLogo, setSavingLogo] = useState(false)

  useEffect(() => {
    fetchLandingLogoSettings()
  }, [])

  const fetchLandingLogoSettings = async () => {
    setLoadingLogo(true)
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('setting_key, setting_value')
        .in('setting_key', ['landing_logo_url', 'landing_logo_enabled'])

      if (error) throw error

      const logoSetting = data?.find((item: any) => item.setting_key === 'landing_logo_url')
      const enabledSetting = data?.find((item: any) => item.setting_key === 'landing_logo_enabled')

      if (logoSetting?.setting_value) {
        setLandingLogoUrl(logoSetting.setting_value)
      }

      const enabledValue = enabledSetting?.setting_value
      if (typeof enabledValue === 'boolean') {
        setLandingLogoEnabled(enabledValue)
      } else if (typeof enabledValue === 'string') {
        setLandingLogoEnabled(enabledValue === 'true')
      }
    } catch (error: any) {
      console.error('Error fetching landing logo settings:', error)
      toast.error(t('error_loading_logo') || 'Error al cargar el logo')
    } finally {
      setLoadingLogo(false)
    }
  }

  const upsertSiteSetting = async (setting_key: string, setting_value: any, setting_type: 'string' | 'boolean' = 'string') => {
    const { error } = await supabase
      .from('site_settings')
      .upsert([
        {
          setting_key,
          setting_value,
          setting_type,
          category: 'branding',
          description: setting_key === 'landing_logo_url'
            ? 'Logo de la barra superior de la landing'
            : 'Visibilidad del logo de la barra superior'
        }
      ], {
        onConflict: 'setting_key'
      })

    if (error) throw error
  }

  const handleLandingLogoUpload = async (url: string) => {
    setSavingLogo(true)
    try {
      setLandingLogoUrl(url)
      await upsertSiteSetting('landing_logo_url', url, 'string')
      toast.success(t('landing_logo_saved'))
    } catch (error: any) {
      console.error('Error updating landing logo:', error)
      toast.error(t('error_saving_logo') || `Error: ${error.message}`)
    } finally {
      setSavingLogo(false)
    }
  }

  const handleToggleLandingLogo = async () => {
    const nextValue = !landingLogoEnabled
    setLandingLogoEnabled(nextValue)
    setSavingLogo(true)

    try {
      await upsertSiteSetting('landing_logo_enabled', nextValue, 'boolean')
      toast.success(nextValue ? t('logo_visible') : t('logo_hidden'))
    } catch (error: any) {
      console.error('Error toggling landing logo:', error)
      setLandingLogoEnabled(!nextValue)
      toast.error(t('error_saving_logo') || `Error: ${error.message}`)
    } finally {
      setSavingLogo(false)
    }
  }



  return (
    <div className="min-h-screen bg-gray-50">
      <toast.ToastContainer />

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <Globe className="h-7 w-7 text-blue-600" />
                {t('website_management')}
              </h1>
              <p className="text-gray-600 mt-1">{t('website_management_desc')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex gap-6">
            {[
              { id: 'overview', label: t('overview'), icon: Eye },
              { id: 'offers', label: t('offers'), icon: Tag },
              { id: 'metrics', label: t('metrics'), icon: BarChart3 },
              { id: 'content', label: t('content'), icon: Type }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 py-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Landing Logo Controls */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{t('landing_logo')}</h2>
                  <p className="text-sm text-gray-600 mt-1">{t('landing_logo_desc')}</p>
                </div>

                <button
                  type="button"
                  onClick={handleToggleLandingLogo}
                  disabled={savingLogo}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
                    landingLogoEnabled
                      ? 'border-green-200 bg-green-50 text-green-700 hover:bg-green-100'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'
                  } disabled:opacity-50`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${landingLogoEnabled ? 'bg-green-500' : 'bg-gray-400'}`} />
                  {landingLogoEnabled ? t('logo_visible') : t('logo_hidden')}
                </button>
              </div>

              <div className="mt-6">
                {loadingLogo ? (
                  <div className="flex items-center gap-3 text-gray-500 text-sm">
                    <RefreshCw size={16} className="animate-spin" />
                    {t('loading_logo')}
                  </div>
                ) : (
                  <ImageUpload
                    onUploadComplete={handleLandingLogoUpload}
                    currentImage={landingLogoUrl}
                    label={t('landing_logo_label')}
                    bucketName="hola"
                  />
                )}
              </div>
            </div>
          </div>
        )}


        {activeTab === 'content' && (
          <ContentManagement />
        )}

        {activeTab === 'offers' && (
          <WebOffers />
        )}

        {activeTab === 'metrics' && (
          <Metrics />
        )}

      </div>
    </div>
  )
}
