export type PitchType = 'خماسي' | 'سباعي' | 'ثلاثي' | 'بادل' | 'حادي عشر'
export type SportType = 'كرة قدم' | 'بادل'

export interface Field {
  id: string
  name: string
  area: string
  city: string
  sportType: SportType
  pitchType: PitchType
  pricePerHour: number
  rating: number
  reviews: number
  description: string
  amenities: string[]
  openFrom: number
  openTo: number
  hue: number
  featured?: boolean
}

export interface Booking {
  id: string
  fieldId: string
  fieldName: string
  area: string
  date: string
  start: number
  hours: number
  total: number
  playerName: string
  phone: string
  createdAt: string
}
