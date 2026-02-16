import { useState, useRef } from 'react'
import { Upload, X, Video, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useLanguage } from '@/context/LanguageContext'

interface VideoUploadProps {
  onUploadComplete: (url: string) => void
  currentVideo?: string
  label?: string
  required?: boolean
  bucketName?: string
}

export default function VideoUpload({ 
  onUploadComplete, 
  currentVideo, 
  label,
  required = false,
  bucketName = 'hola'
}: VideoUploadProps) {
  const { t } = useLanguage()
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | undefined>(currentVideo)
  const [error, setError] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type - accept videos and audio (MP3)
    const validVideoTypes = ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo', 'video/webm', 'video/x-matroska', 'video/avi']
    const validAudioTypes = ['audio/mpeg', 'audio/mp3', 'audio/mp4', 'audio/x-m4a', 'audio/wav', 'audio/ogg', 'audio/x-wav', 'audio/wave']
    const fileExtension = file.name.toLowerCase().split('.').pop()
    const validExtensions = ['mp4', 'mov', 'avi', 'webm', 'mp3', 'm4a', 'wav', 'ogg', 'wmv', 'flv', 'mkv']
    
    const isValidType = validVideoTypes.includes(file.type) || 
                       validAudioTypes.includes(file.type) || 
                       file.type.startsWith('video/') ||
                       file.type.startsWith('audio/') ||
                       validExtensions.includes(fileExtension || '')

    if (!isValidType) {
      setError('Por favor selecciona un archivo de video (MP4, MOV, AVI, WEBM) o audio (MP3)')
      return
    }

    // Validate file size (max 50MB for videos/audio)
    if (file.size > 50 * 1024 * 1024) {
      setError('El archivo debe ser menor a 50MB')
      return
    }

    setError('')
    setUploading(true)

    try {
      // Get current user to verify authentication
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        throw new Error(t('must_be_authenticated') || 'Debes estar autenticado')
      }

      // Generate unique filename
      const fileExt = file.name.split('.').pop()
      const fileName = `video-${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`
      const filePath = `videos/${fileName}`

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
          throw new Error(`El bucket ${bucketName} no existe`)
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
      console.error('Error uploading video:', error)
      setError(error.message || 'Error al subir el video')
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
            {preview.toLowerCase().endsWith('.mp3') || preview.toLowerCase().includes('audio') || preview.toLowerCase().endsWith('.m4a') ? (
              <audio
                src={preview}
                controls
                className="w-full h-full"
              />
            ) : (
              <video
                src={preview}
                controls
                className="w-full h-full object-contain"
              />
            )}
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
            Cambiar archivo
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
            accept="audio/*,video/*"
            onChange={handleFileSelect}
            disabled={uploading}
            className="hidden"
          />
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {uploading ? (
              <>
                <Loader2 className="w-10 h-10 text-blue-500 mb-3 animate-spin" />
                <p className="text-sm text-blue-600 font-medium">Subiendo video...</p>
              </>
            ) : (
              <>
                <Upload className="w-10 h-10 text-gray-400 mb-3" />
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium text-blue-600">Click para subir</span> o arrastra aquí
                </p>
                <p className="text-xs text-gray-500">MP4, MOV, AVI, WEBM, MP3. El archivo debe ser menor a 50MB</p>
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
          <Video size={12} />
          Archivo cargado correctamente
        </p>
      )}
    </div>
  )
}
