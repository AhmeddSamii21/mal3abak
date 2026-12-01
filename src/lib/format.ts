import React from 'react'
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

const arabicShortDate = new Intl.DateTimeFormat('ar-EG', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

export function formatEGP(amount: number): string {
  return `${amount.toLocaleString('en-US')} ج.م`
}

/** Turns 18 into "6:00 م" */
export function formatTime(hour: number): string {
  const normalized = ((hour % 24) + 24) % 24
  const suffix = normalized < 12 ? 'ص' : 'م'
  const display = normalized % 12 === 0 ? 12 : normalized % 12
  return `${display}:00 ${suffix}`
}

export function formatTimeRange(start: number, hours: number): string {
  return `${formatTime(start)} — ${formatTime(start + hours)}`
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

export function formatDateAr(value: string): string {
  return arabicDate.format(fromISODate(value))
}

export function formatShortDateAr(value: string): string {
  return arabicShortDate.format(fromISODate(value))
}

export function pluralHours(hours: number): string {
  if (hours === 1) return 'ساعة واحدة'
  if (hours === 2) return 'ساعتان'
  return `${hours} ساعات`
}

export function pluralRiyals(count: number): string {
  return count === 1 ? 'تقييم واحد' : `${count} تقييم`
}

export function getDiscount(pricePerHour: number, hours: number): { original: number; amount: number; total: number } {
  const gross = pricePerHour * hours
  const rate = hours >= 3 ? 0.15 : hours === 2 ? 0.1 : 0
  const discountAmount = Math.round(gross * rate)
  return {
    original: gross,
    amount: discountAmount,
    total: gross - discountAmount
  }
}

export function bookingTotal(pricePerHour: number, hours: number): number {
  return getDiscount(pricePerHour, hours).total
}

/**
 * Returns SVG icon for the given amenity
 * @param amenity The amenity name
 * @returns SVG component
 */
export function getAmenityIcon(amenity: string): React.JSX.Element {
  const iconMap: { [key: string]: React.JSX.Element } = {
    'إضاءة ليلية': React.createElement(AmenityLighting),
    'عشب صناعي': React.createElement(AmenityArtificialTurf),
    'غرف تغيير': React.createElement(AmenityChangingRooms),
    'دشات مياه': React.createElement(AmenityShowers),
    'كافتيريا': React.createElement(AmenityCafeteria),
    'موقف سيارات': React.createElement(AmenityParking),
    'واي فاي': React.createElement(AmenityWifi),
    'كرات': React.createElement(AmenityBalls),
    'كرات بادل': React.createElement(AmenityRackets),
    'تأجير مضارب': React.createElement(AmenityRackets),
    'حوائط زجاجية': React.createElement(AmenityGlassWalls),
    'مدرجات': React.createElement(AmenityStands),
    'أرضية مطاطية': React.createElement(AmenityTurf),
    'أرضية سريعة': React.createElement(AmenityTurf),
    'حكم': React.createElement(AmenityReferee),
    'مرمى تدريب': React.createElement(AmenityTrainingGoals),
    'باقات للمدارس': React.createElement(AmenitySchoolPackages),
    'أسعار شهرية': React.createElement(AmenitySchoolPackages),
    'تسخين مجاني': React.createElement(AmenityFreeHeating),
    'منطقة انتظار': React.createElement(AmenityWaitingArea),
  }

  return iconMap[amenity] || React.createElement(AmenityLighting)
}
