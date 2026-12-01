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
 * @returns SVG string
 */
export function getAmenityIcon(amenity: string): string {
  const iconMap: { [key: string]: string } = {
    'إضاءة ليلية': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 00-4 2.83l-.1.14A8 8 0 0012 16a8 8 0 008-8 5 5 0 00-4-2.83l-.1.14A4 4 0 0012 7z"/></svg>',
    'عشب صناعي': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-2a6 6 0 100-12 6 6 0 000 12z"/></svg>',
    'غرف تغيير': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-9h2v2h-2zm0 4h2v2h-2z"/></svg>',
    'دشات مياه': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-9h2v6h-2zm0 8h2v2h-2z"/></svg>',
    'كافتيريا': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-9h2v2h-2zm0 4h2v2h-2z"/></svg>',
    'موقف سيارات': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 18h-2V8h-2v10h-6V8h-2v10H6V6h14v12zm-8-6h2v2h-2zm0 4h2v2h-2z"/></svg>',
    'واي فاي': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v2H4zm0 4h16v2H4zm0-8h16v2H4z"/></svg>',
    'كرات / كرات بادل': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-2a6 6 0 100-12 6 6 0 000 12z"/></svg>',
    'تأجير مضارب': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-2a6 6 0 100-12 6 6 0 000 12z"/></svg>',
    'حوائط زجاجية': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z"/></svg>',
    'مدرجات': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z"/></svg>',
    'أرضية مطاطية / أرضية سريعة': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z"/></svg>',
    'حكم': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-2a6 6 0 100-12 6 6 0 000 12z"/></svg>',
    'مرمى تدريب': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-2a6 6 0 100-12 6 6 0 000 12z"/></svg>',
    'باقات للمدارس / أسعار شهرية': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z"/></svg>',
    'تسخين مجاني': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-2a6 6 0 100-12 6 6 0 000 12z"/></svg>',
    'منطقة انتظار': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z"/></svg>',
  }

  return iconMap[amenity] || '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>'
}
