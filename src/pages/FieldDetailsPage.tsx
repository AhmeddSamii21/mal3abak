import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fields, getField } from '../data/fields'
import { PitchMedia } from '../components/PitchMedia'
import { useBookings } from '../context/BookingsContext'
import {
  addDays,
  bookingTotal,
  formatDateAr,
  formatEGP,
  formatTime,
  formatTimeRange,
  pluralHours,
  todayISO,
} from '../lib/format'
import type { Booking, Field } from '../types'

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
          <p className="empty__icon" aria-hidden="true">🥅</p>
          <h1>الملعب ده مش موجود</h1>
          <p>يمكن الرابط قديم أو الملعب اتشال من الدليل.</p>
          <Link to="/fields" className="btn btn--primary">
            رجوع لكل الملاعب
          </Link>
        </div>
      </div>
    )
  }

  const total = bookingTotal(field.pricePerHour, hours)
  const maxHours = Math.max(MIN_HOURS, Math.min(MAX_HOURS, field.openTo - field.openFrom))
  const similar = fields.filter((item) => item.id !== field.id && item.city === field.city).slice(0, 2)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: typeof errors = {}

    if (playerName.trim().length < 3) {
      nextErrors.name = 'اكتب اسمك بالكامل (٣ حروف على الأقل)'
    }
    if (!/^01[0125]\d{8}$/.test(phone.replace(/[\s-]/g, ''))) {
      nextErrors.phone = 'اكتب رقم موبايل مصري صحيح مثل 01012345678'
    }
    if (start === null) {
      nextErrors.slot = 'اختار معاد البداية الأول'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0 || start === null) return

    const created = addBooking({
      fieldId: field.id,
      fieldName: field.name,
      area: `${field.area} · ${field.city}`,
      date,
      start,
      hours,
      total,
      playerName: playerName.trim(),
      phone: phone.replace(/[\s-]/g, ''),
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
            <span className="confirm-card__icon" aria-hidden="true">✅</span>
            <h1>تم تأكيد الحجز</h1>
            <p className="confirm-card__lead">
              جزاك الله خير يا {confirmed.playerName.split(' ')[0]} — كلّمنا في الملعب لو احتجت تأجيل
              الموعد.
            </p>

            <dl className="summary-list">
              <div>
                <dt>الملعب</dt>
                <dd>{confirmed.fieldName}</dd>
              </div>
              <div>
                <dt>المنطقة</dt>
                <dd>{confirmed.area}</dd>
              </div>
              <div>
                <dt>التاريخ</dt>
                <dd>{formatDateAr(confirmed.date)}</dd>
              </div>
              <div>
                <dt>الوقت</dt>
                <dd dir="rtl">{formatTimeRange(confirmed.start, confirmed.hours)}</dd>
              </div>
              <div>
                <dt>المدة</dt>
                <dd>{pluralHours(confirmed.hours)}</dd>
              </div>
              <div className="summary-list__total">
                <dt>الإجمالي</dt>
                <dd>{formatEGP(confirmed.total)}</dd>
              </div>
            </dl>

            <div className="confirm-card__actions">
              <Link to="/bookings" className="btn btn--primary">
                شوف حجوزاتي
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
                احجز تاني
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
        <nav className="breadcrumb" aria-label="مسار التنقل">
          <Link to="/">الرئيسية</Link>
          <span aria-hidden="true">/</span>
          <Link to="/fields">الملاعب</Link>
          <span aria-hidden="true">/</span>
          <span className="breadcrumb__current">{field.name}</span>
        </nav>

        <div className="details">
          <div className="details__main">
            <div className="details__hero">
              <PitchMedia field={field} variant="hero" />
              <div className="details__hero-body">
                <span className="pill">{field.pitchType}</span>
                <h1>{field.name}</h1>
                <p className="details__meta">
                  {field.area} · {field.city}
                  <span className="rating">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3.6l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8z" />
                    </svg>
                    {field.rating.toFixed(1)}
                  </span>
                  <span className="details__reviews">{field.reviews} تقييم</span>
                </p>
              </div>
            </div>

            <section className="card">
              <h2>عن الملعب</h2>
              <p className="muted">{field.description}</p>
              <dl className="facts">
                <div>
                  <dt>ساعات العمل</dt>
                  <dd>
                    {formatTime(field.openFrom)} — {formatTime(field.openTo)}
                  </dd>
                </div>
                <div>
                  <dt>السعر الأساسي</dt>
                  <dd>{formatEGP(field.pricePerHour)} / ساعة</dd>
                </div>
                <div>
                  <dt>نوع الملعب</dt>
                  <dd>{field.pitchType}</dd>
                </div>
              </dl>
            </section>

            <section className="card">
              <h2>المرافق</h2>
              <ul className="amenities">
                {field.amenities.map((amenity) => (
                  <li key={amenity}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {amenity}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="details__aside">
            <form className="booking-card" onSubmit={handleSubmit} noValidate>
              <div className="booking-card__head">
                <h2>احجز موعدك</h2>
                <p>
                  <strong>{formatEGP(field.pricePerHour)}</strong> / ساعة
                </p>
              </div>

              <div className="field">
                <label htmlFor="booking-date">اليوم</label>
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
                <p className="hint">{formatDateAr(date)}</p>
              </div>

              <div className="field">
                <span className="field__label">عدد الساعات</span>
                <div className="chip-row" role="group" aria-label="عدد الساعات">
                  {Array.from({ length: maxHours }, (_, index) => index + MIN_HOURS).map((value) => (
                    <button
                      key={value}
                      type="button"
                      className={value === hours ? 'chip is-active' : 'chip'}
                      aria-pressed={value === hours}
                      onClick={() => handleHoursChange(value)}
                    >
                      {pluralHours(value)}
                    </button>
                  ))}
                </div>
                <p className="hint">خصم ١٠٪ لساعتين و١٥٪ لثلاث ساعات أو أكثر.</p>
              </div>

              <div className="field">
                <span className="field__label">معاد البداية</span>
                <div className="slot-grid" role="group" aria-label="المواعيد المتاحة">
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
                          ? 'الموعد محجوز'
                          : slot.reason === 'past'
                            ? 'الموعد فات'
                            : undefined
                      }
                      onClick={() => setStart(slot.hour)}
                    >
                      {formatTime(slot.hour)}
                    </button>
                  ))}
                </div>
                {slots.length === 0 && <p className="hint">لا توجد مواعيد لهذا اليوم.</p>}
                {errors.slot && <p className="error">{errors.slot}</p>}
              </div>

              <div className="field">
                <label htmlFor="booking-name">اسمك</label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder="مثال: أحمد سامي"
                  value={playerName}
                  onChange={(event) => setPlayerName(event.target.value)}
                />
                {errors.name && <p className="error">{errors.name}</p>}
              </div>

              <div className="field">
                <label htmlFor="booking-phone">رقم الموبايل</label>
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
                <div>
                  <span>المدة</span>
                  <strong>{pluralHours(hours)}</strong>
                </div>
                <div>
                  <span>الموعد</span>
                  <strong>{start === null ? 'لسه ما اختارتش' : formatTimeRange(start, hours)}</strong>
                </div>
                <div className="booking-card__total">
                  <span>الإجمالي</span>
                  <strong>{formatEGP(total)}</strong>
                </div>
              </div>

              <button type="submit" className="btn btn--primary btn--block">
                تأكيد الحجز
              </button>
              <p className="hint hint--center">الدفع كاش في الملعب — مفيش رسوم مسبقة.</p>
            </form>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="section section--tight">
            <div className="section__head">
              <div>
                <p className="eyebrow">قريب منك</p>
                <h2>ملاعب تانية في {field.city}</h2>
              </div>
            </div>
            <div className="fields-grid fields-grid--two">
              {similar.map((item) => (
                <article key={item.id} className="mini-card">
                  <div>
                    <h3>{item.name}</h3>
                    <p className="muted">
                      {item.area} · {item.pitchType} · {formatEGP(item.pricePerHour)} / ساعة
                    </p>
                  </div>
                  <Link to={`/fields/${item.id}`} className="btn btn--ghost btn--sm">
                    شوف
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
