import { useState, useRef } from 'react'
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useLanguage } from '@/context/LanguageContext'

interface ImageUploadProps {
  onUploadComplete: (url: string) => void
  currentImage?: string
  label?: string
  required?: boolean
  bucketName?: string
}

export default function ImageUpload({ 
  onUploadComplete, 
  currentImage, 
  label,
  required = false,
  bucketName = 'hola' // Cambia a 'web-offers' cuando crees el bucket
}: ImageUploadProps) {
  const { t } = useLanguage()
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | undefined>(currentImage)
  const [error, setError] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError(t('select_image_file'))
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError(t('image_max_size'))
      return
    }

    setError('')
    setUploading(true)

    try {
      // Get current user to verify authentication
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        throw new Error(t('must_be_authenticated'))
      }

      // Generate unique filename
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`
      const filePath = `${fileName}`

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        })

      if (uploadError) {
        // If bucket doesn't exist, try to create it
        if (uploadError.message.includes('not found')) {
          throw new Error(t('bucket_not_exist').replace('{bucket}', bucketName))
        }
        throw uploadError
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(bucketName)
        .getPublicUrl(filePath)

      setPreview(publicUrl)
      onUploadComplete(publicUrl)
      
    } catch (error: any) {
      console.error('Error uploading image:', error)
      setError(error.message || t('upload_image_error'))
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } finally {
      setUploading(false)
    }
  }

  const handleRemove = () => {
    setPreview(undefined)
    onUploadComplete('')
    setError('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      {preview ? (
        <div className="relative group">
          <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200">
            <img
              src={preview}
              alt={t('preview')}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <button
                onClick={handleRemove}
                className="opacity-0 group-hover:opacity-100 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
                type="button"
              >
                <X size={18} />
              </button>
            </div>
          </div>
          <button
            onClick={handleClick}
            type="button"
            className="mt-2 text-sm text-blue-600 hover:text-blue-700"
          >
            {t('change_image')}
          </button>
        </div>
      ) : (
        <label
          onClick={handleClick}
          className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
            uploading
              ? 'border-blue-400 bg-blue-50'
              : error
              ? 'border-red-300 bg-red-50'
              : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            disabled={uploading}
            className="hidden"
          />
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {uploading ? (
              <>
                <Loader2 className="w-10 h-10 text-blue-500 mb-3 animate-spin" />
                <p className="text-sm text-blue-600 font-medium">{t('uploading_image')}</p>
              </>
            ) : (
              <>
                <Upload className="w-10 h-10 text-gray-400 mb-3" />
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium text-blue-600">{t('click_to_upload')}</span> {t('or_drag_here')}
                </p>
                <p className="text-xs text-gray-500">PNG, JPG, GIF {t('image_max_size')}</p>
              </>
            )}
          </div>
        </label>
      )}

      {error && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <X size={14} />
          {error}
        </p>
      )}

      {preview && !error && (
        <p className="text-xs text-gray-500 flex items-center gap-1">
          <ImageIcon size={12} />
          {t('image_loaded_successfully')}
        </p>
      )}
    </div>
  )
}
