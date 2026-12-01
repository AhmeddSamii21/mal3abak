import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useBookings } from '../context/BookingsContext'
import {
  formatDateAr,
  formatEGP,
  formatTimeRange,
  fromISODate,
  pluralHours,
} from '../lib/format'
import type { Booking } from '../types'

function bookingTime(booking: Booking): number {
  const date = fromISODate(booking.date)
  date.setHours(booking.start + booking.hours, 0, 0, 0)
  return date.getTime()
}

export function BookingsPage() {
  const { bookings, cancelBooking } = useBookings()
  const [pendingCancel, setPendingCancel] = useState<string | null>(null)

  const { upcoming, past, spent } = useMemo(() => {
    const now = Date.now()
    const sorted = [...bookings].sort((a, b) => bookingTime(a) - bookingTime(b))
    return {
      upcoming: sorted.filter((booking) => bookingTime(booking) >= now),
      past: sorted.filter((booking) => bookingTime(booking) < now).reverse(),
      spent: bookings.reduce((sum, booking) => sum + booking.total, 0),
    }
  }, [bookings])

  return (
    <div className="section">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">حسابك</p>
          <h1>حجوزاتي</h1>
          <p className="page-head__lead">
            {bookings.length === 0
              ? 'لسه ماعندكش حجوزات. اختار ملعب وابدأ أول ماتش.'
              : `عندك ${upcoming.length} حجز قادم و${past.length} حجز سابق — إجمالي ${formatEGP(spent)}.`}
          </p>
        </header>

        {bookings.length === 0 ? (
          <div className="empty">
            <p className="empty__icon" aria-hidden="true">📅</p>
            <h2>ابدأ أول حجز</h2>
            <p>اختار ملعب من الدليل، حدد الموعد، وهتلاقي الحجز هنا على طول.</p>
            <Link to="/fields" className="btn btn--primary">
              تصفح الملاعب
            </Link>
          </div>
        ) : (
          <div className="stack">
            {upcoming.length > 0 && (
              <section>
                <h2 className="group-title">الحجوزات القادمة</h2>
                <ul className="booking-list">
                  {upcoming.map((booking) => (
                    <BookingRow
                      key={booking.id}
                      booking={booking}
                      state="upcoming"
                      confirming={pendingCancel === booking.id}
                      onAskCancel={() => setPendingCancel(booking.id)}
                      onDismiss={() => setPendingCancel(null)}
                      onCancel={() => {
                        cancelBooking(booking.id)
                        setPendingCancel(null)
                      }}
                    />
                  ))}
                </ul>
              </section>
            )}

            {past.length > 0 && (
              <section>
                <h2 className="group-title">حجوزات سابقة</h2>
                <ul className="booking-list">
                  {past.map((booking) => (
                    <BookingRow key={booking.id} booking={booking} state="past" />
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

interface BookingRowProps {
  booking: Booking
  state: 'upcoming' | 'past'
  confirming?: boolean
  onAskCancel?: () => void
  onDismiss?: () => void
  onCancel?: () => void
}

function BookingRow({
  booking,
  state,
  confirming = false,
  onAskCancel,
  onDismiss,
  onCancel,
}: BookingRowProps) {
  return (
    <li className={state === 'past' ? 'booking-row is-past' : 'booking-row'}>
      <div className="booking-row__date" aria-hidden="true">
        <span>{fromISODate(booking.date).getDate()}</span>
        <small>
          {new Intl.DateTimeFormat('ar-EG', { month: 'short' }).format(fromISODate(booking.date))}
        </small>
      </div>

      <div className="booking-row__info">
        <h3>{booking.fieldName}</h3>
        <p className="muted">{booking.area}</p>
        <p className="booking-row__when">
          {formatDateAr(booking.date)} · {formatTimeRange(booking.start, booking.hours)} ·{' '}
          {pluralHours(booking.hours)}
        </p>
      </div>

      <div className="booking-row__side">
        <span className={state === 'past' ? 'badge badge--muted' : 'badge badge--live'}>
          {state === 'past' ? 'خلص' : 'قادم'}
        </span>
        <strong className="booking-row__total">{formatEGP(booking.total)}</strong>

        {state === 'upcoming' && onAskCancel && (
          <div className="booking-row__actions">
            <Link to={`/fields/${booking.fieldId}`} className="btn btn--ghost btn--xs">
              احجز تاني
            </Link>
            {confirming ? (
              <span className="confirm-inline">
                <button type="button" className="btn btn--danger btn--xs" onClick={onCancel}>
                  أكد الإلغاء
                </button>
                <button type="button" className="btn btn--ghost btn--xs" onClick={onDismiss}>
                  تراجع
                </button>
              </span>
            ) : (
              <button type="button" className="btn btn--ghost btn--xs" onClick={onAskCancel}>
                إلغاء
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  )
}
