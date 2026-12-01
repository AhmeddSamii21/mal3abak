import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Booking } from '../types'

const STORAGE_KEY = 'mal3abak:bookings:v1'

interface BookingsContextValue {
  bookings: Booking[]
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => Booking
  cancelBooking: (id: string) => void
  isSlotTaken: (fieldId: string, date: string, start: number, hours: number) => boolean
}

const BookingsContext = createContext<BookingsContextValue | null>(null)

function readStoredBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is Booking => {
      if (typeof item !== 'object' || item === null) return false
      const booking = item as Partial<Booking>
      return (
        typeof booking.id === 'string' &&
        typeof booking.fieldId === 'string' &&
        typeof booking.date === 'string' &&
        typeof booking.start === 'number' &&
        typeof booking.hours === 'number'
      )
    })
  } catch {
    return []
  }
}

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `bk_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(readStoredBookings)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
  }, [bookings])

  const addBooking = useCallback((booking: Omit<Booking, 'id' | 'createdAt'>) => {
    const created: Booking = {
      ...booking,
      id: makeId(),
      createdAt: new Date().toISOString(),
    }
    setBookings((current) => [...current, created])
    return created
  }, [])

  const cancelBooking = useCallback((id: string) => {
    setBookings((current) => current.filter((booking) => booking.id !== id))
  }, [])

  const isSlotTaken = useCallback(
    (fieldId: string, date: string, start: number, hours: number) =>
      bookings.some(
        (booking) =>
          booking.fieldId === fieldId &&
          booking.date === date &&
          start < booking.start + booking.hours &&
          booking.start < start + hours,
      ),
    [bookings],
  )

  const value = useMemo<BookingsContextValue>(
    () => ({ bookings, addBooking, cancelBooking, isSlotTaken }),
    [bookings, addBooking, cancelBooking, isSlotTaken],
  )

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>
}

export function useBookings(): BookingsContextValue {
  const context = useContext(BookingsContext)
  if (!context) {
    throw new Error('useBookings must be used inside a BookingsProvider')
  }
  return context
}
