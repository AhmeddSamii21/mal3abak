import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fields, getField } from '../data/fields'
import { PitchMedia } from '../components/PitchMedia'
import { useBookings } from '../context/BookingsContext'
import { useLanguage } from '../context/LanguageContext'
import {
  addDays,
  getDiscount,
  getAmenityIcon,
  getPitchTypeLabel,
  formatDate,
  formatEGP,
  formatTime,
  formatTimeRange,
  pluralHours,
  todayISO,
} from '../lib/format'
import type { Booking, Field } from '../types'
import { FieldCard } from '../components/FieldCard'

const MAX_DAYS_AHEAD = 30
const MIN_HOURS = 1
const MAX_HOURS = 4

type SlotCheck = (fieldId: string, date: string, start: number, hours: number) => boolean

function isStartAvailable(
  field: Field,
  date: string,
  start: number,
  hours: number,
  isToday: boolean,
  isSlotTaken: SlotCheck,
): boolean {
  const isPast = isToday && start <= new Date().getHours()
  return start + hours <= field.openTo && !isPast && !isSlotTaken(field.id, date, start, hours)
}

export function FieldDetailsPage() {
  const { lang } = useLanguage()
  const { fieldId } = useParams()
  const field = getField(fieldId)
  const { addBooking, isSlotTaken } = useBookings()

  const [date, setDate] = useState(todayISO())
  const [hours, setHours] = useState(1)
  const [start, setStart] = useState<number | null>(null)
  const [playerName, setPlayerName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<{ name?: string; phone?: string; slot?: string }>({})
  const [confirmed, setConfirmed] = useState<Booking | null>(null)

  const isToday = date === todayISO()

  const slots = useMemo(() => {
    if (!field) return []
    const now = new Date()
    return Array.from({ length: Math.max(0, field.openTo - field.openFrom) }, (_, index) => {
      const hour = field.openFrom + index
      const fits = hour + hours <= field.openTo
      const isPast = isToday && hour <= now.getHours()
      const taken = isSlotTaken(field.id, date, hour, hours)
      return { hour, available: fits && !isPast && !taken, reason: isPast ? 'past' : taken ? 'taken' : null }
    })
  }, [field, date, hours, isSlotTaken, isToday])

  if (!field) {
    return (
      <div className="section">
        <div className="container empty">
          <p className="empty__icon" aria-hidden="true">ðŸ¥…</p>
          <h1>{lang === 'ar' ? 'Ø§Ù„Ù…Ù„Ø¹Ø¨ Ø¯Ù‡ Ù…Ø´ Ù…ÙˆØ¬ÙˆØ¯' : 'Field not found'}</h1>
          <p>{lang === 'ar' ? 'ÙŠÙ…ÙƒÙ† Ø§Ù„Ø±Ø§Ø¨Ø· Ù‚Ø¯ÙŠÙ… Ø£Ùˆ Ø§Ù„Ù…Ù„Ø¹Ø¨ Ø§ØªØ´Ø§Ù„ Ù…Ù† Ø§Ù„Ø¯Ù„ÙŠÙ„.' : 'The link might be outdated or the field was removed.'}</p>
          <Link to="/fields" className="btn btn--primary">
            {lang === 'ar' ? 'Ø±Ø¬ÙˆØ¹ Ù„ÙƒÙ„ Ø§Ù„Ù…Ù„Ø§Ø¹Ø¨' : 'Back to all fields'}
          </Link>
        </div>
      </div>
    )
  }

  const discount = getDiscount(field.pricePerHour, hours)
  const maxHours = Math.max(MIN_HOURS, Math.min(MAX_HOURS, field.openTo - field.openFrom))
  const similar = fields.filter((item) => item.id !== field.id && item.pitchType === field.pitchType).slice(0, 3)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: typeof errors = {}

    if (playerName.trim().length < 3) {
      nextErrors.name = lang === 'ar' ? 'Ø§ÙƒØªØ¨ Ø§Ø³Ù…Ùƒ Ø¨Ø§Ù„ÙƒØ§Ù…Ù„ (Ù£ Ø­Ø±ÙˆÙ Ø¹Ù„Ù‰ Ø§Ù„Ø£Ù‚Ù„)' : 'Enter your full name (at least 3 letters)'
    }
    const phoneValue = phone.replace(/[\s-]/g, '')
    if (!/^01[0125]\d{8}$/.test(phoneValue)) {
      nextErrors.phone = lang === 'ar' ? 'Ø§ÙƒØªØ¨ Ø±Ù‚Ù… Ù…ÙˆØ¨Ø§ÙŠÙ„ Ù…ØµØ±ÙŠ ØµØ­ÙŠØ­ Ù…Ø«Ù„ 01012345678' : 'Enter a valid Egyptian mobile number like 01012345678'
    }
    if (start === null) {
      nextErrors.slot = lang === 'ar' ? 'Ø§Ø®ØªØ§Ø± Ù…Ø¹Ø§Ø¯ Ø§Ù„Ø¨Ø¯Ø§ÙŠØ© Ø§Ù„Ø£ÙˆÙ„' : 'Select a start time first'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0 || start === null) return

    const created = addBooking({
      fieldId: field.id,
      fieldName: field.name,
      area: `${field.area} Â· ${field.city}`,
      date,
      start,
      hours,
      total: discount.total,
      playerName: playerName.trim(),
      phone: phoneValue,
    })
    setConfirmed(created)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleHoursChange = (nextHours: number) => {
    setHours(nextHours)
    setStart((current) => {
      if (current === null) return null
      if (isStartAvailable(field, date, current, nextHours, isToday, isSlotTaken)) {
        return current
      }

      const nearest = Array.from(
        { length: Math.max(0, field.openTo - field.openFrom) },
        (_, index) => field.openFrom + index,
      )
        .filter((hour) => isStartAvailable(field, date, hour, nextHours, isToday, isSlotTaken))
        .reduce<number | null>(
          (best, hour) =>
            best === null || Math.abs(hour - current) < Math.abs(best - current) ? hour : best,
          null,
        )

      return nearest
    })
  }

  if (confirmed) {
    return (
      <div className="section">
        <div className="container container--narrow">
          <div className="confirm-card">
            <span className="confirm-card__icon" aria-hidden="true">âœ…</span>
            <h1>{lang === 'ar' ? 'ØªÙ… ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø¬Ø²' : 'Booking Confirmed'}</h1>
            <p className="confirm-card__lead">
              {lang === 'ar'
                ? `Ø¬Ø²Ø§Ùƒ Ø§Ù„Ù„Ù‡ Ø®ÙŠØ± ÙŠØ§ ${confirmed.playerName.split(' ')[0]} â€” ÙƒÙ„Ù‘Ù…Ù†Ø§ ÙÙŠ Ø§Ù„Ù…Ù„Ø¹Ø¨ Ù„Ùˆ Ø§Ø­ØªØ¬Øª ØªØ£Ø¬ÙŠÙ„ Ø§Ù„Ù…ÙˆØ¹Ø¯.`
                : `Thank you ${confirmed.playerName.split(' ')[0]} â€” call us at the field if you need to reschedule.`}
            </p>

            <dl className="summary-list">
              <div>
                <dt>{lang === 'ar' ? 'Ø§Ù„Ù…Ù„Ø¹Ø¨' : 'Field'}</dt>
                <dd>{confirmed.fieldName}</dd>
              </div>
              <div>
                <dt>{lang === 'ar' ? 'Ø§Ù„Ù…Ù†Ø·Ù‚Ø©' : 'Area'}</dt>
                <dd>{confirmed.area}</dd>
              </div>
              <div>
                <dt>{lang === 'ar' ? 'Ø§Ù„ØªØ§Ø±ÙŠØ®' : 'Date'}</dt>
                <dd>{formatDate(confirmed.date, lang)}</dd>
              </div>
              <div>
                <dt>{lang === 'ar' ? 'Ø§Ù„ÙˆÙ‚Øª' : 'Time'}</dt>
                <dd dir="rtl">{formatTimeRange(confirmed.start, confirmed.hours, lang)}</dd>
              </div>
              <div>
                <dt>{lang === 'ar' ? 'Ø§Ù„Ù…Ø¯Ø©' : 'Duration'}</dt>
                <dd>{pluralHours(confirmed.hours, lang)}</dd>
              </div>
              <div className="summary-list__total">
                <dt>{lang === 'ar' ? 'Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ' : 'Total'}</dt>
                <dd>{formatEGP(confirmed.total, lang)}</dd>
              </div>
            </dl>

            <div className="confirm-card__actions">
              <Link to="/bookings" className="btn btn--primary">
                {lang === 'ar' ? 'Ø´ÙˆÙ Ø­Ø¬ÙˆØ²Ø§ØªÙŠ' : 'View My Bookings'}
              </Link>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setConfirmed(null)
                  setStart(null)
                  setPlayerName('')
                  setPhone('')
                  setErrors({})
                }}
              >
                {lang === 'ar' ? 'Ø§Ø­Ø¬Ø² ØªØ§Ù†ÙŠ' : 'Book Again'}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="section">
      <div className="container">
        <nav className="breadcrumb" aria-label={lang === 'ar' ? 'مسار التنقل' : 'Navigation Breadcrumb'}>
          <Link to="/">{lang === 'ar' ? 'الرئيسية' : 'Home'}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/fields">{lang === 'ar' ? 'الملاعب' : 'Fields'}</Link>
          <span aria-hidden="true">/</span>
          <span className="breadcrumb__current">{lang === 'ar' ? field.name : field.nameEn}</span>
        </nav>

        <div className="details">
          <div className="details__main">
            <div className="details__hero">
              <PitchMedia field={field} variant="hero" />
              <div className="details__hero-body">
                <span className="pill">{lang === 'ar' ? field.pitchType : getPitchTypeLabel(field.pitchType, lang)}</span>
                <h1>{lang === 'ar' ? field.name : field.nameEn}</h1>
                <p className="details__meta">
                  {lang === 'ar' ? `${field.area} · ${field.city}` : `${field.areaEn} · ${field.cityEn}`}
                  <span className="rating">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3.6l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8z" />
                    </svg>
                    {field.rating.toFixed(1)}
                  </span>
                  <span className="details__reviews">{field.reviews} {lang === 'ar' ? 'ØªÙ‚ÙŠÙŠÙ…' : 'reviews'}</span>
                </p>
              </div>
            </div>

            <section className="card">
              <h2>{lang === 'ar' ? 'Ø¹Ù† Ø§Ù„Ù…Ù„Ø¹Ø¨' : 'About the Field'}</h2>
              <p className="muted">{lang === 'ar' ? field.description : field.descriptionEn}</p>
            </section>

            <section className="card">
              <h2>{lang === 'ar' ? 'Ø§Ù„Ø£Ø³Ø¹Ø§Ø± ÙˆØ§Ù„Ù…ÙˆØ§Ø¹ÙŠØ¯' : 'Pricing & Schedule'}</h2>
              <dl className="facts">
                <div>
                  <dt>{lang === 'ar' ? 'Ø³Ø§Ø¹Ø§Øª Ø§Ù„Ø¹Ù…Ù„' : 'Working Hours'}</dt>
                  <dd>
                    {formatTime(field.openFrom, lang)} â€” {formatTime(field.openTo, lang)}
                  </dd>
                </div>
                <div>
                  <dt>{lang === 'ar' ? 'Ø§Ù„Ø³Ø¹Ø± Ø§Ù„Ø£Ø³Ø§Ø³ÙŠ' : 'Base Price'}</dt>
                  <dd>{formatEGP(field.pricePerHour, lang)} / {lang === 'ar' ? 'Ø³Ø§Ø¹Ø©' : 'hr'}</dd>
                </div>
                <div>
                  <dt>{lang === 'ar' ? 'Ù†ÙˆØ¹ Ø§Ù„Ù…Ù„Ø¹Ø¨' : 'Type'}</dt>
                  <dd>{lang === 'ar' ? field.pitchType : getPitchTypeLabel(field.pitchType, lang)}</dd>
                </div>
              </dl>
            </section>

            <section className="card">
              <h2>{lang === 'ar' ? 'Ø§Ù„Ù…Ø±Ø§ÙÙ‚' : 'Amenities'}</h2>
              <ul className="amenities">
                {field.amenities.map((amenity, index) => (
                  <li key={amenity}>
                    {getAmenityIcon(amenity)}
                    <span>{lang === 'ar' ? amenity : field.amenitiesEn[index]}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="details__aside">
            <form className="booking-card" onSubmit={handleSubmit} noValidate>
              <div className="booking-card__head">
                <h2>{lang === 'ar' ? 'Ø§Ø­Ø¬Ø² Ù…ÙˆØ¹Ø¯Ùƒ' : 'Book Your Slot'}</h2>
                <p>
                  <strong>{formatEGP(field.pricePerHour, lang)}</strong> / {lang === 'ar' ? 'Ø³Ø§Ø¹Ø©' : 'hr'}
                </p>
              </div>

              <div className="field">
                <label htmlFor="booking-date">{lang === 'ar' ? 'Ø§Ù„ÙŠÙˆÙ…' : 'Date'}</label>
                <input
                  id="booking-date"
                  type="date"
                  value={date}
                  min={todayISO()}
                  max={addDays(todayISO(), MAX_DAYS_AHEAD)}
                  onChange={(event) => {
                    setDate(event.target.value || todayISO())
                    setStart(null)
                  }}
                />
                <p className="hint">{formatDate(date, lang)}</p>
              </div>

              <div className="field">
                <span className="field__label">{lang === 'ar' ? 'Ø¹Ø¯Ø¯ Ø§Ù„Ø³Ø§Ø¹Ø§Øª' : 'Duration'}</span>
                <div className="chip-row" role="group" aria-label="Ø¹Ø¯Ø¯ Ø§Ù„Ø³Ø§Ø¹Ø§Øª">
                  {Array.from({ length: maxHours }, (_, index) => index + MIN_HOURS).map((value) => (
                    <button
                      key={value}
                      type="button"
                      className={value === hours ? 'chip is-active' : 'chip'}
                      aria-pressed={value === hours}
                      onClick={() => handleHoursChange(value)}
                    >
                      {pluralHours(value, lang)}
                    </button>
                  ))}
                </div>
                <p className="hint">
                  {lang === 'ar'
                    ? 'Ø®ØµÙ… Ù¡Ù Ùª Ù„Ø³Ø§Ø¹ØªÙŠÙ† ÙˆÙ¡Ù¥Ùª Ù„Ø«Ù„Ø§Ø« Ø³Ø§Ø¹Ø§Øª Ø£Ùˆ Ø£ÙƒØ«Ø±.'
                    : '10% discount for 2 hours, 15% for 3+ hours.'}
                </p>
              </div>

              <div className="field">
                <span className="field__label">{lang === 'ar' ? 'Ù…Ø¹Ø§Ø¯ Ø§Ù„Ø¨Ø¯Ø§ÙŠØ©' : 'Start Time'}</span>
                <div className="slot-grid" role="group" aria-label="Ø§Ù„Ù…ÙˆØ§Ø¹ÙŠØ¯ Ø§Ù„Ù…ØªØ§Ø­Ø©">
                  {slots.map((slot) => (
                    <button
                      key={slot.hour}
                      type="button"
                      className={
                        slot.hour === start
                          ? 'slot is-active'
                          : slot.available
                            ? 'slot'
                            : 'slot is-disabled'
                      }
                      disabled={!slot.available}
                      aria-pressed={slot.hour === start}
                      title={
                        slot.reason === 'taken'
                          ? (lang === 'ar' ? 'Ø§Ù„Ù…ÙˆØ¹Ø¯ Ù…Ø­Ø¬ÙˆØ²' : 'Slot taken')
                          : slot.reason === 'past'
                            ? (lang === 'ar' ? 'Ø§Ù„Ù…ÙˆØ¹Ø¯ ÙØ§Øª' : 'Past slot')
                            : undefined
                      }
                      onClick={() => setStart(slot.hour)}
                    >
                      {formatTime(slot.hour, lang)}
                    </button>
                  ))}
                </div>
                {slots.length === 0 && <p className="hint">{lang === 'ar' ? 'Ù„Ø§ ØªÙˆØ¬Ø¯ Ù…ÙˆØ§Ø¹ÙŠØ¯ Ù„Ù‡Ø°Ø§ Ø§Ù„ÙŠÙˆÙ….' : 'No slots available for this day.'}</p>}
                {errors.slot && <p className="error">{errors.slot}</p>}
              </div>

              <div className="field">
                <label htmlFor="booking-name">{lang === 'ar' ? 'Ø§Ø³Ù…Ùƒ' : 'Your Name'}</label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder={lang === 'ar' ? 'Ù…Ø«Ø§Ù„: Ø£Ø­Ù…Ø¯ Ø³Ø§Ù…ÙŠ' : 'e.g. Ahmed Sami'}
                  value={playerName}
                  onChange={(event) => setPlayerName(event.target.value)}
                />
                {errors.name && <p className="error">{errors.name}</p>}
              </div>

              <div className="field">
                <label htmlFor="booking-phone">{lang === 'ar' ? 'Ø±Ù‚Ù… Ø§Ù„Ù…ÙˆØ¨Ø§ÙŠÙ„' : 'Phone Number'}</label>
                <input
                  id="booking-phone"
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  autoComplete="tel"
                  placeholder="01012345678"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
                {errors.phone && <p className="error">{errors.phone}</p>}
              </div>

              <div className="booking-card__summary">
                {discount.amount > 0 && (
                  <>
                    <div className="booking-card__summary-row">
                      <span>{lang === 'ar' ? 'Ø§Ù„Ø³Ø¹Ø± Ø§Ù„Ø£ØµÙ„ÙŠ' : 'Original Price'}</span>
                      <span>{formatEGP(discount.original, lang)}</span>
                    </div>
                    <div className="booking-card__summary-row is-discount">
                      <span>{lang === 'ar' ? 'Ø§Ù„Ø®ØµÙ…' : 'Discount'}</span>
                      <span>-{formatEGP(discount.amount, lang)}</span>
                    </div>
                  </>
                )}
                <div className="booking-card__total">
                  <span>{lang === 'ar' ? 'Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ' : 'Total'}</span>
                  <strong>{formatEGP(discount.total, lang)}</strong>
                </div>
              </div>

              <button type="submit" className="btn btn--primary btn--block">
                {lang === 'ar' ? 'ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø¬Ø²' : 'Confirm Booking'}
              </button>
              <p className="hint hint--center">
                {lang === 'ar' ? 'Ø§Ù„Ø¯ÙØ¹ ÙƒØ§Ø´ ÙÙŠ Ø§Ù„Ù…Ù„Ø¹Ø¨ â€” Ù…ÙÙŠØ´ Ø±Ø³ÙˆÙ… Ù…Ø³Ø¨Ù‚Ø©.' : 'Pay cash at the field â€” no advance fees.'}
              </p>
            </form>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="section section--tight">
            <div className="section__head">
              <h2>{lang === 'ar' ? 'Ù…Ù„Ø§Ø¹Ø¨ Ù…Ø´Ø§Ø¨Ù‡Ø©' : 'Similar Fields'}</h2>
            </div>
            <div className="fields-grid fields-grid--three">
              {similar.map((item) => (
                <FieldCard key={item.id} field={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}


