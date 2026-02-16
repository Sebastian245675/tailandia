import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

interface CustomContent {
  content_key: string
  language_code: string
  content_value: string
  is_active: boolean
}

// Cache for content to avoid repeated queries
const contentCache: Record<string, CustomContent | null> = {}
const cacheTimestamp: Record<string, number> = {}
const CACHE_DURATION = 0 // No cache - always fetch fresh data for immediate updates

// Function to clear cache (useful when content is updated)
export function clearContentCache() {
  Object.keys(contentCache).forEach(key => delete contentCache[key])
  Object.keys(cacheTimestamp).forEach(key => delete cacheTimestamp[key])
}

// Function to clear cache for a specific language
export function clearContentCacheForLanguage(languageCode: string) {
  const normalizedLangCode = (languageCode || '').trim().toLowerCase()
  Object.keys(contentCache).forEach(key => {
    if (key.endsWith(`_${normalizedLangCode}`)) {
      delete contentCache[key]
      delete cacheTimestamp[key]
    }
  })
}

export function useSiteContent(
  contentKey: string,
  languageCode: string,
  defaultValue: string = ''
): string {
  const [content, setContent] = useState<string>(defaultValue)
  const cacheKey = `${contentKey}_${languageCode}`

  useEffect(() => {
    const fetchContent = async () => {
      // Normalize language code to lowercase
      const normalizedLangCode = (languageCode || '').trim().toLowerCase()
      const normalizedCacheKey = `${contentKey}_${normalizedLangCode}`
      
      // Check cache first (only if cache duration > 0)
      if (CACHE_DURATION > 0) {
        const now = Date.now()
        if (
          contentCache[normalizedCacheKey] &&
          cacheTimestamp[normalizedCacheKey] &&
          now - cacheTimestamp[normalizedCacheKey] < CACHE_DURATION
        ) {
          const cached = contentCache[normalizedCacheKey]
          if (cached && cached.is_active) {
            setContent(cached.content_value)
            return
          } else {
            setContent(defaultValue)
            return
          }
        }
      }

      try {
        // Fetch content and filter by normalized language code client-side
        // This handles cases where language_code might be stored in different cases
        const { data, error } = await supabase
          .from('site_custom_content')
          .select('*')
          .eq('content_key', contentKey)
          .eq('is_active', true)

        if (error && error.code !== 'PGRST116') {
          console.error('Error fetching custom content:', error)
          setContent(defaultValue)
          return
        }

        // Find matching item with normalized language code comparison
        const matchingItem = data?.find((item: CustomContent) => {
          const storedLangCode = (item.language_code || '').trim().toLowerCase()
          return storedLangCode === normalizedLangCode && item.is_active
        })

        // Debug logging in development
        if (process.env.NODE_ENV === 'development') {
          console.log('🔍 useSiteContent Debug:', {
            contentKey,
            languageCode,
            normalizedLangCode,
            foundItems: data?.length || 0,
            matchingItem: matchingItem ? {
              content_key: matchingItem.content_key,
              language_code: matchingItem.language_code,
              content_value: matchingItem.content_value,
              is_active: matchingItem.is_active
            } : null,
            allItems: data?.map((item: CustomContent) => ({
              content_key: item.content_key,
              language_code: item.language_code,
              is_active: item.is_active
            }))
          })
        }

        if (matchingItem && matchingItem.is_active) {
          setContent(matchingItem.content_value)
          if (CACHE_DURATION > 0) {
            contentCache[normalizedCacheKey] = matchingItem
            cacheTimestamp[normalizedCacheKey] = Date.now()
          }
        } else {
          setContent(defaultValue)
          if (CACHE_DURATION > 0) {
            contentCache[normalizedCacheKey] = null
            cacheTimestamp[normalizedCacheKey] = Date.now()
          }
        }
      } catch (error) {
        console.error('Error fetching custom content:', error)
        setContent(defaultValue)
      }
    }

    fetchContent()
  }, [contentKey, languageCode, defaultValue])

  return content
}

// Hook to get all custom content for a language at once
export function useAllSiteContent(languageCode: string): Record<string, string> {
  const [content, setContent] = useState<Record<string, string>>({})

  useEffect(() => {
    const fetchAllContent = async () => {
      try {
        // Normalize language code to lowercase (same as useTranslations)
        const normalizedLangCode = (languageCode || '').trim().toLowerCase()
        
        // Fetch all active content and filter by normalized language code
        // This handles cases where language_code might be stored in different cases
        const { data, error } = await supabase
          .from('site_custom_content')
          .select('*')
          .eq('is_active', true)

        if (error) {
          console.error('Error fetching all custom content:', error)
          return
        }

        const contentMap: Record<string, string> = {}
        data?.forEach((item: CustomContent) => {
          // Normalize stored language code for comparison
          const storedLangCode = (item.language_code || '').trim().toLowerCase()
          if (item.is_active && storedLangCode === normalizedLangCode) {
            contentMap[item.content_key] = item.content_value
          }
        })
        
        // Debug logging in development
        if (process.env.NODE_ENV === 'development') {
          console.log('🔍 useAllSiteContent Debug:', {
            languageCode,
            normalizedLangCode,
            totalItems: data?.length || 0,
            matchedItems: Object.keys(contentMap).length,
            matchedKeys: Object.keys(contentMap),
            allLanguageCodes: data?.map((item: CustomContent) => item.language_code)
          })
        }
        
        setContent(contentMap)
      } catch (error) {
        console.error('Error fetching all custom content:', error)
      }
    }

    fetchAllContent()
    
    // Set up a polling mechanism to check for updates every 2 seconds
    // This ensures immediate updates when content is changed in CMS
    const pollInterval = setInterval(() => {
      fetchAllContent()
    }, 2000) // Check every 2 seconds
    
    return () => clearInterval(pollInterval)
  }, [languageCode])

  return content
}
