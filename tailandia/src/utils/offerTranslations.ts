// Helper function to get translated content from web offers
// This function retrieves translated fields (title, description, category) based on the current language

interface WebOffer {
  id: string;
  title: string;
  description?: string;
  category?: string;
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
  [key: string]: any;
}

/**
 * Gets translated content for a web offer based on the current language
 * @param offer - The web offer object
 * @param field - The field to translate ('title', 'description', or 'category')
 * @param language - The language code (e.g., 'pl', 'en', 'es', 'ru')
 * @returns The translated content or fallback to default field
 */
export const getTranslatedContent = (
  offer: WebOffer,
  field: 'title' | 'description' | 'category',
  language: string
): string => {
  if (!offer) return '';
  
  const langCode = language.toLowerCase().trim();
  const translationKey = `${field}_${langCode}`;
  const translatedValue = (offer as any)[translationKey];

  // Debug logging in development
  if (process.env.NODE_ENV === 'development' && !translatedValue) {
    console.log(`⚠️ Translation missing for ${field} in ${langCode}:`, {
      offerId: offer.id,
      translationKey,
      availableKeys: Object.keys(offer).filter(k => k.startsWith(`${field}_`)),
      fallbackValue: offer[field as keyof WebOffer]
    });
  }

  // If translation exists and is not empty, use it
  if (translatedValue && String(translatedValue).trim()) {
    return String(translatedValue).trim();
  }

  // Fallback to default field (usually Polish or the original field)
  if (field === 'title') return offer.title || '';
  if (field === 'description') return offer.description || '';
  if (field === 'category') return offer.category || '';

  return '';
};
