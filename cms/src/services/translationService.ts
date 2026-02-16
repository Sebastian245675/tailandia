/**
 * Translation Service using multiple free APIs
 * Primary: LibreTranslate (auto-detect language)
 * Fallback: MyMemory Translation API
 * Both are free, no API key required
 */

/**
 * Simple language detection based on common words and patterns
 * Returns language code or null if uncertain
 */
function detectLanguage(text: string): string | null {
  if (!text || text.trim().length < 2) return null
  
  const lowerText = text.toLowerCase().trim()
  
  // Spanish indicators (including common Spanish words and patterns)
  const spanishWords = ['el', 'la', 'de', 'que', 'y', 'es', 'en', 'un', 'una', 'por', 'con', 'para', 'este', 'producto', 'ideal', 'comercial', 'prueba', 'pruebas', 'pruebe', 'madre', 'padre', 'casa', 'vida', 'mundo', 'tiempo', 'persona', 'trabajo', 'día', 'año', 'vez', 'hombre', 'mujer', 'niño', 'niña', 'hijo', 'hija', 'familia', 'amigo', 'amiga']
  const spanishPatterns = [/[áéíóúñü]/i] // Spanish-specific characters
  const spanishCount = spanishWords.filter(word => lowerText.includes(word)).length
  const spanishCharCount = spanishPatterns.filter(pattern => pattern.test(text)).length
  
  // English indicators
  const englishWords = ['the', 'and', 'is', 'in', 'to', 'of', 'a', 'that', 'it', 'with', 'for', 'as', 'was', 'on', 'are', 'test', 'try', 'proof']
  const englishCount = englishWords.filter(word => lowerText.includes(word)).length
  
  // Polish indicators
  const polishWords = ['i', 'w', 'na', 'z', 'do', 'że', 'się', 'nie', 'od', 'po', 'za', 'przez', 'dla', 'przy', 'nad', 'ten', 'produkt', 'jest', 'idealny', 'środek', 'dowodowy', 'tata', 'mama', 'papa', 'dom', 'kobieta', 'mężczyzna', 'dziecko', 'syn', 'córka', 'rodzina', 'przyjaciel', 'przyjaciółka']
  const polishCount = polishWords.filter(word => lowerText.includes(word)).length
  
  // Polish-specific characters (ą, ć, ę, ł, ń, ó, ś, ź, ż)
  const hasPolishChars = /[ąćęłńóśźż]/i.test(text)
  const polishCharCount = hasPolishChars ? 3 : 0
  
  // Russian indicators (Cyrillic characters)
  const hasCyrillic = /[а-яё]/i.test(text)
  
  // Count scores (boost languages if they have specific characters)
  const scores = {
    es: spanishCount + (spanishCharCount * 2),
    en: englishCount,
    pl: polishCount + polishCharCount,
    ru: hasCyrillic ? 5 : 0
  }
  
  // For very short texts (1-2 words), be more lenient
  const wordCount = text.trim().split(/\s+/).length
  if (wordCount <= 2 && lowerText.length >= 3) {
    // If it looks like Spanish (has Spanish words or characters), prefer Spanish
    if (spanishCount > 0 || spanishCharCount > 0) {
      scores.es += 2
    }
    // If it looks like Polish (has Polish words or characters), prefer Polish
    if (polishCount > 0 || polishCharCount > 0) {
      scores.pl += 2
    }
  }
  
  // Find language with highest score
  const maxScore = Math.max(...Object.values(scores))
  if (maxScore === 0) return null
  
  const detectedLang = Object.entries(scores).find(([_, score]) => score === maxScore)?.[0]
  
  console.log('🔍 Language detection:', { 
    text: text.substring(0, 30), 
    wordCount,
    scores, 
    detectedLang,
    spanishCharCount
  })
  
  return detectedLang || null
}

interface TranslationResponse {
  responseData: {
    translatedText: string
    match: number
  }
  quotaFinished: boolean
  mtLangSupported: string | null
  responseDetails: string
  responseStatus: number
  responderId: string
  exception_code: string | null
  matches: Array<{
    id: string
    segment: string
    translation: string
    source: string
    target: string
    quality: string
    reference: string | null
    usage_count: number
    subject: string
    created_by: string
    last_updated_by: string
    create_date: string
    last_updated_date: string
    match: number
  }>
}

// Language code mapping for MyMemory API
const LANGUAGE_MAP: Record<string, string> = {
  'pl': 'pl',
  'en': 'en',
  'es': 'es',
  'ru': 'ru',
  'fr': 'fr',
  'de': 'de',
  'it': 'it',
  'pt': 'pt',
  'zh': 'zh',
  'ja': 'ja',
  'ko': 'ko',
  'ar': 'ar',
  'hi': 'hi'
}

/**
 * Translate text from source language to target language
 * @param text - Text to translate
 * @param fromLang - Source language code (e.g., 'es', 'en', 'pl')
 * @param toLang - Target language code (e.g., 'es', 'en', 'pl')
 * @returns Translated text
 */
export async function translateText(
  text: string,
  fromLang: string,
  toLang: string
): Promise<string> {
  if (!text || !text.trim()) {
    return ''
  }

  // If same language, return original
  if (fromLang.toLowerCase() === toLang.toLowerCase()) {
    return text.trim()
  }

  // Map language codes
  const targetLang = LANGUAGE_MAP[toLang.toLowerCase()] || toLang.toLowerCase()
  const specifiedFromLang = fromLang.toLowerCase()
  
  // Detect actual language of the text
  const detectedLang = detectLanguage(text)
  
  // For very short texts (1-2 words), trust the specified language more
  const wordCount = text.trim().split(/\s+/).length
  const isShortText = wordCount <= 2
  
  // For short texts (1-2 words), ALWAYS trust the specified language
  // This prevents false detections like "madre" or "tata i mama" being detected incorrectly
  let actualSourceLang = specifiedFromLang
  if (detectedLang && !isShortText) {
    // For longer texts, use detected language if it's different and confident
    const hasSpecificChars = /[ąćęłńóśźżа-яёáéíóúñü]/i.test(text)
    if (detectedLang === specifiedFromLang || (hasSpecificChars && detectedLang !== specifiedFromLang)) {
      actualSourceLang = detectedLang
    }
    // Otherwise, trust the specified language
  }
  // For short texts, always use specified language - user knows what they're typing
  
  const sourceLang = LANGUAGE_MAP[actualSourceLang] || actualSourceLang

  console.log('🌐 Translation request:', {
    text: text.substring(0, 50),
    textLength: text.length,
    specifiedFromLang: fromLang,
    detectedLang,
    actualSourceLang,
    toLang: targetLang,
    willTranslate: actualSourceLang !== targetLang
  })

  try {
    // Use MyMemory API with detected or specified source language
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`
    
    console.log('🌐 Using MyMemory API:', { 
      text: text.substring(0, 50), 
      fromLang: sourceLang, 
      toLang: targetLang, 
      detectedLang,
      url 
    })
    
    const response = await fetch(url)
    
    if (!response.ok) {
      console.error('❌ Translation API HTTP error:', response.status, response.statusText)
      throw new Error(`Translation API error: ${response.statusText}`)
    }

    const data: TranslationResponse = await response.json()
    
    console.log('📥 MyMemory API response:', {
      status: data.responseStatus,
      originalText: text,
      translatedText: data.responseData?.translatedText,
      match: data.responseData?.match,
      details: data.responseDetails,
      areSame: text.toLowerCase() === data.responseData?.translatedText?.toLowerCase()
    })

    if (data.responseStatus === 200 && data.responseData?.translatedText) {
      const translated = data.responseData.translatedText.trim()
      
      console.log('✅ Translation successful:', { 
        original: text.substring(0, 50), 
        translated: translated.substring(0, 50),
        isDifferent: translated.toLowerCase() !== text.toLowerCase()
      })
      return translated
    } else {
      console.warn('⚠️ Translation API returned error:', data.responseDetails)
      // Fallback: return original text if translation fails
      return text.trim()
    }
  } catch (error) {
    console.error('❌ Error translating text:', error)
    // Fallback: return original text if translation fails
    return text.trim()
  }
}

/**
 * Translate multiple texts in parallel
 * @param texts - Array of texts to translate
 * @param fromLang - Source language code
 * @param toLang - Target language code
 * @returns Array of translated texts
 */
export async function translateMultiple(
  texts: string[],
  fromLang: string,
  toLang: string
): Promise<string[]> {
  // Translate in parallel with a small delay to avoid rate limiting
  const translations = await Promise.all(
    texts.map((text, index) => 
      new Promise<string>((resolve) => {
        // Small delay to avoid rate limiting (50ms between requests)
        setTimeout(async () => {
          const translated = await translateText(text, fromLang, toLang)
          resolve(translated)
        }, index * 50)
      })
    )
  )
  
  return translations
}

/**
 * Translate offer fields (title, description, category) to all target languages
 * @param fields - Object with title, description, and category in source language
 * @param fromLang - Source language code
 * @param toLangs - Array of target language codes
 * @returns Object with translations for each language
 */
export async function translateOfferFields(
  fields: { title: string; description: string; category: string },
  fromLang: string,
  toLangs: string[]
): Promise<Record<string, { title: string; description: string; category: string }>> {
  console.log('🚀 translateOfferFields called:', {
    fields: {
      title: fields.title?.substring(0, 30),
      description: fields.description?.substring(0, 30),
      category: fields.category?.substring(0, 30)
    },
    fromLang,
    toLangs
  })

  const translations: Record<string, { title: string; description: string; category: string }> = {}

  // Detect the actual language of the source text using the detectLanguage function
  const sampleText = fields.title || fields.description || fields.category || ''
  const detectedLang = detectLanguage(sampleText)
  
  // Determine actual source language
  let actualSourceLang = fromLang.toLowerCase()
  
  if (detectedLang) {
    // If we detected a language, use it (unless it's the same as fromLang)
    actualSourceLang = detectedLang
  } else {
    // Fallback: simple detection for Spanish
    const lowerSample = sampleText.toLowerCase()
    const spanishWords = ['el', 'la', 'de', 'que', 'y', 'es', 'en', 'un', 'una', 'por', 'con', 'para', 'este', 'producto', 'ideal', 'comercial', 'prueba']
    const isSpanish = spanishWords.some(word => lowerSample.includes(word))
    if (isSpanish) {
      actualSourceLang = 'es'
    }
  }
  
  console.log('🔍 Source language detection:', {
    fromLang,
    detectedLang,
    actualSourceLang,
    sampleText: sampleText.substring(0, 50)
  })

  // Translate to each target language
  for (const toLang of toLangs) {
    const toLangLower = toLang.toLowerCase()
    
    // Only skip if the target language matches the ACTUAL source language (not the specified one)
    if (toLangLower === actualSourceLang) {
      // Same language, use original
      console.log(`⏭️ Skipping ${toLang} (same as actual source language: ${actualSourceLang})`)
      translations[toLangLower] = {
        title: fields.title.trim(),
        description: fields.description.trim(),
        category: fields.category.trim()
      }
      continue
    }

    try {
      console.log(`🔄 Translating to ${toLang}...`)
      
      // Translate all three fields in parallel
      // Use actualSourceLang instead of fromLang to handle cases where text is in Spanish but fromLang is Polish
      console.log(`📝 Translating fields to ${toLang}:`, {
        title: fields.title?.substring(0, 30),
        description: fields.description?.substring(0, 30),
        category: fields.category?.substring(0, 30),
        specifiedFromLang: fromLang,
        actualSourceLang
      })
      
      const [translatedTitle, translatedDescription, translatedCategory] = await Promise.all([
        fields.title ? translateText(fields.title, actualSourceLang, toLang) : Promise.resolve(''),
        fields.description ? translateText(fields.description, actualSourceLang, toLang) : Promise.resolve(''),
        fields.category ? translateText(fields.category, actualSourceLang, toLang) : Promise.resolve('')
      ])
      
      console.log(`📥 Translated fields for ${toLang}:`, {
        originalTitle: fields.title,
        translatedTitle: translatedTitle,
        titleChanged: fields.title?.toLowerCase() !== translatedTitle?.toLowerCase(),
        originalDescription: fields.description?.substring(0, 30),
        translatedDescription: translatedDescription?.substring(0, 30),
        originalCategory: fields.category,
        translatedCategory: translatedCategory
      })

      translations[toLangLower] = {
        title: translatedTitle,
        description: translatedDescription,
        category: translatedCategory
      }

      console.log(`✅ Translation to ${toLang} completed:`, {
        title: translatedTitle,
        description: translatedDescription,
        category: translatedCategory,
        titleLength: translatedTitle?.length,
        descriptionLength: translatedDescription?.length,
        categoryLength: translatedCategory?.length
      })

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 200))
    } catch (error) {
      console.error(`❌ Error translating to ${toLang}:`, error)
      // Fallback: use original text
      translations[toLangLower] = {
        title: fields.title.trim(),
        description: fields.description.trim(),
        category: fields.category.trim()
      }
    }
  }

  console.log('🎉 All translations completed:', Object.keys(translations))
  return translations
}
