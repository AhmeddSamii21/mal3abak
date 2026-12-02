export type Language = 'ar' | 'en'

const translations = {
  ar: {
    nav: { home: 'الرئيسية', fields: 'الملاعب', bookings: 'حجوزاتي' },
    brand: { name: 'ملعبك', tagline: 'احجز والعب' },
    cta: 'احجز ملعبك',
    common: { back: 'رجوع', error: 'خطأ', unknownType: 'نوع غير معروف', noResults: 'لا توجد نتائج' }
  },
  en: {
    nav: { home: 'Home', fields: 'Fields', bookings: 'My Bookings' },
    brand: { name: 'Mal3abak', tagline: 'Book & Play' },
    cta: 'Book a Field',
    common: { back: 'Back', error: 'Error', unknownType: 'Unknown Type', noResults: 'No Results' }
  },
}

export function t(lang: Language, key: string): string {
  const keys = key.split('.')
  let value: any = translations[lang]
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k]
    } else {
      return key
    }
  }
  return typeof value === 'string' ? value : key
}
