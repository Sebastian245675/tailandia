import { useState, useEffect } from 'react'
import { Save, Upload, Loader2, HelpCircle, Copy, Globe } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useToast } from '@/components/Toast'
import { useLanguage } from '@/context/LanguageContext'
import { useCurrency } from '@/context/CurrencyContext'

export default function Settings() {
    const { success, error: showError, ToastContainer } = useToast()
    const { t, setLanguage } = useLanguage()
    const { setCurrency } = useCurrency()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [settings, setSettings] = useState({
        company_name: '',
        company_email: '',
        company_phone: '',
        company_address: '',
        company_logo: '',
        currency: 'USD',
        primary_color: '#2e86de',
        language: 'es',
        city: '',
        postal_code: '',
        state: '',
        country: 'Colombia'
    })

    useEffect(() => {
        fetchSettings()
    }, [])

    async function fetchSettings() {
        const { data } = await supabase.from('settings').select('*').single()
        if (data) {
            setSettings({
                company_name: data.company_name || '',
                company_email: data.company_email || '',
                company_phone: data.company_phone || '',
                company_address: data.company_address || '',
                company_logo: data.company_logo || '',
                currency: data.currency || 'USD',
                primary_color: data.primary_color || '#2e86de',
                language: data.language || 'es',
                city: data.city || '',
                postal_code: data.postal_code || '',
                state: data.state || '',
                country: data.country || 'Colombia'
            })
        }
        setLoading(false)
    }

    const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setUploading(true)
        try {
            const fileExt = file.name.split('.').pop()
            const fileName = `logo-${Date.now()}.${fileExt}`
            const filePath = `logos/${fileName}`

            // Get current user to verify authentication
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                showError(t('must_be_authenticated_settings'))
                setUploading(false)
                return
            }

            const { error: uploadError } = await supabase.storage
                .from('hola')
                .upload(filePath, file, {
                    cacheControl: '3600',
                    upsert: false
                })

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from('hola')
                .getPublicUrl(filePath)

            const updatedSettings = { ...settings, company_logo: publicUrl }
            setSettings(updatedSettings)
            
            // Guardar inmediatamente en la BD
            const { error: updateError } = await supabase.from('settings').update({ company_logo: publicUrl }).eq('id', '00000000-0000-0000-0000-000000000000')
            if (updateError) throw updateError
            
            success(t('logo_uploaded_success'))
        } catch (error: any) {
            console.error('Error uploading logo:', error)
            if (error.message?.includes('row-level security')) {
                showError('Error de permisos. Ve a Supabase > Storage > "hola" > Policies y asegúrate de permitir uploads.')
            } else {
                showError(`${t('error_uploading_image')}: ${error.message || error}`)
            }
        } finally {
            setUploading(false)
        }
    }

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)

        try {
            setLanguage(settings.language as any)
            setCurrency(settings.currency as any)

            // Solo guardar campos que sabemos que existen en la BD
            const settingsToSave = {
                company_name: settings.company_name,
                company_email: settings.company_email,
                company_phone: settings.company_phone,
                company_address: settings.company_address,
                company_logo: settings.company_logo,
                primary_color: settings.primary_color,
                // Intentar guardar los nuevos campos, si fallan no pasa nada
                ...(settings.currency && { currency: settings.currency }),
                ...(settings.language && { language: settings.language }),
                ...(settings.city && { city: settings.city }),
                ...(settings.postal_code && { postal_code: settings.postal_code }),
                ...(settings.state && { state: settings.state }),
                ...(settings.country && { country: settings.country })
            }

            const { error } = await supabase
                .from('settings')
                .update(settingsToSave)
                .eq('id', '00000000-0000-0000-0000-000000000000')
            
            if (error) {
                console.error('Error saving settings:', error)
                showError(t('error_saving_settings'))
            } else {
                success(t('settings_saved_success'))
            }
        } catch (err) {
            console.error('Exception saving settings:', err)
            showError(t('error_saving_settings'))
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-500" size={32} />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <ToastContainer />

            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-8 py-6">
                    <h1 className="text-2xl font-semibold text-gray-900">{t('company_profile_settings')}</h1>
                    <p className="text-sm text-gray-500 mt-1">{t('manage_company_info')}</p>
                </div>
            </div>

            <form onSubmit={handleSave} className="max-w-7xl mx-auto px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Left Column - General Information */}
                    <div className="space-y-6">

                        {/* Company Logo & Name Card */}
                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                            <div className="flex items-start gap-4 mb-6">
                                <HelpCircle size={16} className="text-gray-400 mt-1" />
                                <div className="flex-1">
                                    <h3 className="text-sm font-medium text-gray-900 mb-1">{t('general_information')}</h3>
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <span>{t('location_info')}</span>
                                        <Copy size={12} className="cursor-pointer hover:text-gray-700" />
                                        <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">XyCAU4fLxbSghdMXGd</span>
                                    </div>
                                </div>
                            </div>

                            {/* Logo Upload */}
                            <div className="flex flex-col items-center mb-6">
                                <div className="relative group">
                                    {settings.company_logo ? (
                                        <div className="relative">
                                            <img
                                                src={settings.company_logo}
                                                alt="Logo"
                                                className="w-32 h-32 object-contain rounded-lg border border-gray-200 bg-white p-4"
                                            />
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                                                <Upload size={24} className="text-white" />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors">
                                            <Upload size={32} className="text-gray-400 mb-2" />
                                            <span className="text-xs text-gray-500">{t('upload_logo')}</span>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleLogoUpload}
                                        disabled={uploading}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-wait"
                                    />
                                    {uploading && (
                                        <div className="absolute inset-0 bg-white/90 rounded-lg flex items-center justify-center">
                                            <Loader2 className="animate-spin text-blue-500" size={24} />
                                        </div>
                                    )}
                                </div>
                                <div className="text-center mt-4">
                                    <p className="text-sm font-medium text-gray-700 mb-1">{t('company_logo')}</p>
                                    <p className="text-xs text-gray-500">{t('logo_size_hint')}</p>
                                    <div className="flex gap-2 mt-3">
                                        <button type="button" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                                            {t('upload')}
                                        </button>
                                        <span className="text-gray-300">|</span>
                                        <button type="button" className="text-xs text-gray-600 hover:text-gray-700">
                                            {t('delete')}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Company Name */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {t('friendly_business_name')}
                                </label>
                                <input
                                    type="text"
                                    value={settings.company_name}
                                    onChange={e => setSettings({ ...settings, company_name: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="AFE Gym"
                                />
                            </div>

                            {/* Legal Name */}
                            <div className="mb-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <label className="text-sm font-medium text-gray-700">
                                        {t('legal_company_name')}
                                    </label>
                                    <HelpCircle size={14} className="text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    value={settings.company_name}
                                    onChange={e => setSettings({ ...settings, company_name: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="AFE ATHLETIC FITNESS EXPERIENCE CENTRO MEDICO DEPORTIVO"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    {t('legal_name_hint')}
                                </p>
                            </div>

                            {/* Contact Info Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        {t('company_email')}
                                    </label>
                                    <input
                                        type="email"
                                        value={settings.company_email || ''}
                                        onChange={e => setSettings({ ...settings, company_email: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        {t('company_phone')}
                                    </label>
                                    <input
                                        type="tel"
                                        value={settings.company_phone || ''}
                                        onChange={e => setSettings({ ...settings, company_phone: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Right Column - Address */}
                    <div className="space-y-6">

                        {/* Physical Address Card */}
                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                            <div className="flex items-start gap-2 mb-6">
                                <h3 className="text-sm font-medium text-gray-900">{t('physical_address')}</h3>
                                <HelpCircle size={14} className="text-gray-400 mt-0.5" />
                            </div>

                            {/* Address */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {t('postal_address')}
                                </label>
                                <input
                                    type="text"
                                    value={settings.company_address || ''}
                                    onChange={e => setSettings({ ...settings, company_address: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Carrera 66 # 2C - 46"
                                />
                            </div>

                            {/* City & Postal Code */}
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        {t('city')}
                                    </label>
                                    <input
                                        type="text"
                                        value={settings.city || 'Cali'}
                                        onChange={e => setSettings({ ...settings, city: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Cali"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        {t('postal_code')}
                                    </label>
                                    <input
                                        type="text"
                                        value={settings.postal_code || '760035'}
                                        onChange={e => setSettings({ ...settings, postal_code: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="760035"
                                    />
                                </div>
                            </div>

                            {/* State */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {t('state_province_region')}
                                </label>
                                <input
                                    type="text"
                                    value={settings.state || 'Valle del Cauca'}
                                    onChange={e => setSettings({ ...settings, state: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Valle del Cauca"
                                />
                            </div>

                            {/* Country */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {t('country')}
                                </label>
                                <select
                                    value={settings.country}
                                    onChange={e => setSettings({ ...settings, country: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="Colombia">Colombia</option>
                                    <option value="México">México</option>
                                    <option value="España">España</option>
                                    <option value="Argentina">Argentina</option>
                                    <option value="Chile">Chile</option>
                                    <option value="Perú">Perú</option>
                                </select>
                            </div>
                        </div>

                        {/* System Preferences Card */}
                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                            <h3 className="text-sm font-medium text-gray-900 mb-6">{t('system_preferences')}</h3>

                            {/* Currency */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {t('currency')}
                                </label>
                                <select
                                    value={settings.currency}
                                    onChange={e => setSettings({ ...settings, currency: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="USD">$ Dólar (USD)</option>
                                    <option value="EUR">€ Euro (EUR)</option>
                                    <option value="COP">$ Peso Colombiano (COP)</option>
                                    <option value="MXN">$ Peso Mexicano (MXN)</option>
                                </select>
                            </div>

                            {/* Language */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Globe size={14} className="inline mr-1" />
                                    {t('language')}
                                </label>
                                <select
                                    value={settings.language}
                                    onChange={e => setSettings({ ...settings, language: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="es">Español</option>
                                    <option value="en">English</option>
                                    <option value="ru">Русский</option>
                                    <option value="pl">Polski</option>
                                </select>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Save Button */}
                <div className="mt-8 flex justify-end">
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
                    >
                        {saving ? (
                            <>
                                <Loader2 size={16} className="animate-spin" />
                                {t('saving')}
                            </>
                        ) : (
                            <>
                                <Save size={16} />
                                {t('save_changes')}
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}
