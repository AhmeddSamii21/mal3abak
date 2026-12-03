import React from 'react'
import type { Language } from './translations'
import {
  AmenityLighting,
  AmenityArtificialTurf,
  AmenityChangingRooms,
  AmenityShowers,
  AmenityCafeteria,
  AmenityParking,
  AmenityWifi,
  AmenityBalls,
  AmenityRackets,
  AmenityGlassWalls,
  AmenityStands,
  AmenityTurf,
  AmenityReferee,
  AmenityTrainingGoals,
  AmenitySchoolPackages,
  AmenityFreeHeating,
  AmenityWaitingArea,
} from '../components/AmenityIcons'

const arabicDate = new Intl.DateTimeFormat('ar-EG', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const englishDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const arabicShortDate = new Intl.DateTimeFormat('ar-EG', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

const englishShortDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

const arabicMonthShort = new Intl.DateTimeFormat('ar-EG', { month: 'short' })
const englishMonthShort = new Intl.DateTimeFormat('en-US', { month: 'short' })

export function formatEGP(amount: number, lang: Language = 'ar'): string {
  if (lang === 'en') return `${amount.toLocaleString('en-US')} EGP`
  return `${amount.toLocaleString('ar-EG')} ج.م`
}

export function formatTime(hour: number, lang: Language = 'ar'): string {
  const normalized = ((hour % 24) + 24) % 24
  const display = normalized % 12 === 0 ? 12 : normalized % 12
  if (lang === 'en') {
    const suffix = normalized < 12 ? 'AM' : 'PM'
    return `${display}:00 ${suffix}`
  }
  const suffix = normalized < 12 ? 'ص' : 'م'
  return `${display}:00 ${suffix}`
}

export function formatTimeRange(start: number, hours: number, lang: Language = 'ar'): string {
  return `${formatTime(start, lang)} — ${formatTime(start + hours, lang)}`
}

export function toISODate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function fromISODate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function todayISO(): string {
  return toISODate(new Date())
}

export function addDays(value: string, days: number): string {
  const date = fromISODate(value)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

export function formatDate(value: string, lang: Language = 'ar'): string {
  const d = fromISODate(value)
  return (lang === 'en' ? englishDate : arabicDate).format(d)
}

export function formatShortDate(value: string, lang: Language = 'ar'): string {
  const d = fromISODate(value)
  return (lang === 'en' ? englishShortDate : arabicShortDate).format(d)
}

export function formatMonthShort(value: string, lang: Language = 'ar'): string {
  const d = fromISODate(value)
  return (lang === 'en' ? englishMonthShort : arabicMonthShort).format(d)
}

export function pluralHours(hours: number, lang: Language = 'ar'): string {
  if (lang === 'en') return hours === 1 ? '1 hour' : `${hours} hours`
  if (hours === 1) return 'ساعة واحدة'
  if (hours === 2) return 'ساعتان'
  return `${hours} ساعات`
}

export function getDiscount(pricePerHour: number, hours: number): { original: number; amount: number; total: number } {
  const gross = pricePerHour * hours
  const rate = hours >= 3 ? 0.15 : hours === 2 ? 0.1 : 0
  const discountAmount = Math.round(gross * rate)
  return {
    original: gross,
    amount: discountAmount,
    total: gross - discountAmount,
  }
}

const amenityIconMap: Record<string, React.JSX.Element> = {
  'إضاءة ليلية': React.createElement(AmenityLighting),
  'Night Lighting': React.createElement(AmenityLighting),
  'عشب صناعي': React.createElement(AmenityArtificialTurf),
  'Artificial Turf': React.createElement(AmenityArtificialTurf),
  'غرف تغيير': React.createElement(AmenityChangingRooms),
  'Changing Rooms': React.createElement(AmenityChangingRooms),
  'دشات مياه': React.createElement(AmenityShowers),
  'Showers': React.createElement(AmenityShowers),
  'كافتيريا': React.createElement(AmenityCafeteria),
  'Cafeteria': React.createElement(AmenityCafeteria),
  'موقف سيارات': React.createElement(AmenityParking),
  'Parking': React.createElement(AmenityParking),
  'واي فاي': React.createElement(AmenityWifi),
  'Wi-Fi': React.createElement(AmenityWifi),
  'كرات': React.createElement(AmenityBalls),
  'Balls': React.createElement(AmenityBalls),
  'كرات بادل': React.createElement(AmenityBalls),
  'Padel Balls': React.createElement(AmenityBalls),
  'تأجير مضارب': React.createElement(AmenityRackets),
  'Racket Rental': React.createElement(AmenityRackets),
  'حوائط زجاجية': React.createElement(AmenityGlassWalls),
  'Glass Walls': React.createElement(AmenityGlassWalls),
  'مدرجات': React.createElement(AmenityStands),
  'Stands': React.createElement(AmenityStands),
  'أرضية مطاطية': React.createElement(AmenityTurf),
  'Rubber Flooring': React.createElement(AmenityTurf),
  'أرضية سريعة': React.createElement(AmenityTurf),
  'Fast Surface': React.createElement(AmenityTurf),
  'حكم': React.createElement(AmenityReferee),
  'Referee': React.createElement(AmenityReferee),
  'مرمى تدريب': React.createElement(AmenityTrainingGoals),
  'Training Goal': React.createElement(AmenityTrainingGoals),
  'باقات للمدارس': React.createElement(AmenitySchoolPackages),
  'School Packages': React.createElement(AmenitySchoolPackages),
  'أسعار شهرية': React.createElement(AmenitySchoolPackages),
  'Monthly Rates': React.createElement(AmenitySchoolPackages),
  'تسخين مجاني': React.createElement(AmenityFreeHeating),
  'Free Warm-up': React.createElement(AmenityFreeHeating),
  'منطقة انتظار': React.createElement(AmenityWaitingArea),
  'Waiting Area': React.createElement(AmenityWaitingArea),
  'عشب طبيعي': React.createElement(AmenityTurf),
  'Natural Grass': React.createElement(AmenityTurf),
  'نظام صوتي': React.createElement(AmenityLighting),
  'Sound System': React.createElement(AmenityLighting),
}

export function getAmenityIcon(amenity: string): React.JSX.Element {
  return amenityIconMap[amenity] || React.createElement(AmenityLighting)
}

export const pitchTypeLabels: Record<string, { ar: string; en: string }> = {
  'خماسي': { ar: 'خماسي', en: '5-a-side' },
  'سباعي': { ar: 'سباعي', en: '7-a-side' },
  'ثلاثي': { ar: 'ثلاثي', en: '3-a-side' },
  'حادي عشر': { ar: 'حادي عشر', en: '11-a-side' },
  'بادل': { ar: 'بادل', en: 'Padel' },
}

export function getPitchTypeLabel(type: string, lang: Language): string {
  return pitchTypeLabels[type]?.[lang] ?? type
}

export const cityLabels: Record<string, { ar: string; en: string }> = {
  'القاهرة': { ar: 'القاهرة', en: 'Cairo' },
  'القاهرة الجديدة': { ar: 'القاهرة الجديدة', en: 'New Cairo' },
  'الجيزة': { ar: 'الجيزة', en: 'Giza' },
  'الإسكندرية': { ar: 'الإسكندرية', en: 'Alexandria' },
  '٦ أكتوبر': { ar: '٦ أكتوبر', en: '6th of October' },
  'المنصورة': { ar: 'المنصورة', en: 'Mansoura' },
}

export function getCityLabel(city: string, lang: Language): string {
  return cityLabels[city]?.[lang] ?? city
}

export function getSportTypeLabel(type: string, lang: Language): string {
  if (type === 'كرة قدم') return lang === 'en' ? 'Football' : 'كرة قدم'
  if (type === 'بادل') return lang === 'en' ? 'Padel' : 'بادل'
  return type
}
