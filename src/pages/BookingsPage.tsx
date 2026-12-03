import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useBookings } from '../context/BookingsContext'
import { useLanguage } from '../context/LanguageContext'
import {
  formatDate, formatMonthShort,
  formatEGP,
  formatTimeRange,
  fromISODate,
  pluralHours,
} from '../lib/format'
import type { Booking } from '../types'
import type { Language } from '../lib/translations'

function bookingTime(booking: Booking): number {
  const date = fromISODate(booking.date)
  date.setHours(booking.start + booking.hours, 0, 0, 0)
  return date.getTime()
}

export function BookingsPage() {
  const { lang } = useLanguage()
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
          <p className="eyebrow">{lang === 'ar' ? 'حجوزاتك' : 'Your Bookings'}</p>
          <h1>{lang === 'ar' ? 'حجوزاتي' : 'My Bookings'}</h1>
          <p className="page-head__lead">
            {bookings.length === 0
              ? lang === 'ar' 
                ? 'ليس لديك حجوزات بعد. اختر ملعبًا واحجز الآن.'
                : 'You have no bookings yet. Choose a field and book now.'
              : lang === 'ar'
                ? `لديك ${upcoming.length} حجز قادم و${past.length} حجز سابق — إجمالي ${formatEGP(spent, lang)}.`
                : `${upcoming.length} upcoming booking${upcoming.length !== 1 ? 's' : ''} and ${past.length} past booking${past.length !== 1 ? 's' : ''} — total ${formatEGP(spent, lang)}.`}
          </p>
        </header>

        {bookings.length === 0 ? (
          <div className="empty">
            <p className="empty__icon" aria-hidden="true">📅</p>
            <h2>{lang === 'ar' ? 'ابدأ أول حجز' : 'Start Your First Booking'}</h2>
            <p>{lang === 'ar' ? 'اختر ملعبًا من القائمة وابدأ رحلتك في حجز الملاعب.' : 'Choose a field from the list and start your sports field booking journey.'}</p>
            <Link to="/fields" className="btn btn--primary">
              {lang === 'ar' ? 'تصفح الملاعب' : 'Browse Fields'}
            </Link>
          </div>
        ) : (
          <div className="stack">
            {upcoming.length > 0 && (
              <section>
                <h2 className="group-title">{lang === 'ar' ? 'الحجوزات القادمة' : 'Upcoming Bookings'}</h2>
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
                      lang={lang}
                    />
                  ))}
                </ul>
              </section>
            )}

            {past.length > 0 && (
              <section>
                <h2 className="group-title">{lang === 'ar' ? 'الحجوزات السابقة' : 'Past Bookings'}</h2>
                <ul className="booking-list">
                  {past.map((booking) => (
                    <BookingRow key={booking.id} booking={booking} state="past" lang={lang} />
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
  lang: Language
}

function BookingRow({
  booking,
  state,
  confirming = false,
  onAskCancel,
  onDismiss,
  onCancel,
  lang,
}: BookingRowProps) {
  return (
    <li className={state === 'past' ? 'booking-row is-past' : 'booking-row'}>
      <div className="booking-row__date" aria-hidden="true">
        <span>{fromISODate(booking.date).getDate()}</span>
        <small>
          {formatMonthShort(booking.date, lang)}
        </small>
      </div>

      <div className="booking-row__info">
        <h3>{booking.fieldName}</h3>
        <p className="muted">{booking.area}</p>
        <p className="booking-row__when">
          {formatDate(booking.date, lang)} · {formatTimeRange(booking.start, booking.hours, lang)} ·{' '}
          {pluralHours(booking.hours, lang)}
        </p>
      </div>

      <div className="booking-row__side">
        <span className={state === 'past' ? 'badge badge--muted' : 'badge badge--live'}>
          {state === 'past' ? (lang === 'ar' ? 'منتهي' : 'Completed') : (lang === 'ar' ? 'قادم' : 'Upcoming')}
        </span>
        <strong className="booking-row__total">{formatEGP(booking.total, lang)}</strong>

        {state === 'upcoming' && onAskCancel && (
          <div className="booking-row__actions">
            <Link to={`/fields/${booking.fieldId}`} className="btn btn--ghost btn--xs">
              {lang === 'ar' ? 'احجز مرة أخرى' : 'Book Again'}
            </Link>
            {confirming ? (
              <span className="confirm-inline">
                <button type="button" className="btn btn--danger btn--xs" onClick={onCancel}>
                  {lang === 'ar' ? 'أكمل الإلغاء' : 'Confirm Cancel'}
                </button>
                <button type="button" className="btn btn--ghost btn--xs" onClick={onDismiss}>
                  {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </span>
            ) : (
              <button type="button" className="btn btn--ghost btn--xs" onClick={onAskCancel}>
                {lang === 'ar' ? 'إلغاء الحجز' : 'Cancel Booking'}
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  )
}

