import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { cities, fields, pitchTypes } from '../data/fields'
import { FieldCard } from '../components/FieldCard'
import { useLanguage } from '../context/LanguageContext'
import { getCityLabel, getPitchTypeLabel } from '../lib/format'

export function HomePage() {
  const { lang } = useLanguage()
  const navigate = useNavigate()

  const [city, setCity] = useState('')
  const [pitchType, setPitchType] = useState('')

  const featured = fields.filter((field) => field.featured).slice(0, 4)

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (city) params.set('city', city)
    if (pitchType) params.set('type', pitchType)
    const query = params.toString()
    navigate(query ? `/fields?${query}` : '/fields')
  }

  return (
    <>
      <section className="section section--tight animate-fade-in stagger-1">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">{lang === 'ar' ? 'اختر نوع الملعب' : 'Choose Pitch Type'}</p>
              <h2>{lang === 'ar' ? 'تصفح حسب النوع' : 'Browse by Category'}</h2>
            </div>
          </div>

          <div className="category-grid">
            <Link to="/football" className="category-card category-card--football">
              <span className="category-card__icon">⚽</span>
              <div className="category-card__info">
                <h3>{lang === 'ar' ? 'ملاعب كورة' : 'Football Fields'}</h3>
                <p>{lang === 'ar' ? '10 ملعب (خماسي، سباعي، ثلاثي، حادي عشر)' : '10 fields (5-a-side, 7-a-side, 3-a-side, 11-a-side)'}</p>
              </div>
            </Link>
            <Link to="/padel" className="category-card category-card--padel">
              <span className="category-card__icon">🎾</span>
              <div className="category-card__info">
                <h3>{lang === 'ar' ? 'كورتات بادل' : 'Padel Courts'}</h3>
                <p>{lang === 'ar' ? '3 كورتات بمواصفات عالمية' : '3 international specification courts'}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section animate-fade-in stagger-2">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">{lang === 'ar' ? 'الأكثر طلبًا' : 'Most Popular'}</p>
              <h2>{lang === 'ar' ? 'ملاعب مختارة لك' : 'Featured Fields'}</h2>
            </div>
            <Link to="/fields" className="link-arrow">
              {lang === 'ar' ? 'شوف كل الملاعب' : 'View all fields'}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="fields-grid">
            {featured.map((field) => (
              <FieldCard key={field.id} field={field} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted animate-fade-in stagger-3">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">{lang === 'ar' ? 'خطوات بسيطة' : 'Simple Steps'}</p>
              <h2>{lang === 'ar' ? 'إزاي تحجز في ٣ خطوات' : 'How to book in 3 steps'}</h2>
            </div>
          </div>

          <ol className="steps">
            <li className="step">
              <span className="step__number">1</span>
              <h3>{lang === 'ar' ? 'اختار الملعب' : 'Choose a Field'}</h3>
              <p>{lang === 'ar' ? 'اتصفح الملاعب القريبة منك، وشوف النوع والسعر والمرافق قبل الحجز.' : 'Browse nearby fields and view type, price, and amenities before booking.'}</p>
            </li>
            <li className="step">
              <span className="step__number">2</span>
              <h3>{lang === 'ar' ? 'حدد الموعد' : 'Select Time'}</h3>
              <p>{lang === 'ar' ? 'اختار اليوم وعدد الساعات، والمواعيد المحجوزة بتظهر مقفولة تلقائيًا.' : 'Pick your date and hours; taken slots appear locked automatically.'}</p>
            </li>
            <li className="step">
              <span className="step__number">3</span>
              <h3>{lang === 'ar' ? 'أكد الحجز' : 'Confirm Booking'}</h3>
              <p>{lang === 'ar' ? 'سجل اسمك ورقمك، ويظهر الحجز في صفحة «حجوزاتي» بنفس اللحظة.' : 'Enter your name and number, and your booking instantly appears in «My Bookings».'}</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="hero hero--redesigned animate-fade-in stagger-4">
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__bubbles" aria-hidden="true">
          <div className="hero__bubble" />
          <div className="hero__bubble" />
          <div className="hero__bubble" />
          <span className="hero__motif" style={{ top: '15%', left: '12%' }}>⚽</span>
          <span className="hero__motif" style={{ bottom: '20%', right: '15%' }}>🎾</span>
        </div>
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">{lang === 'ar' ? 'ملاعب جاهزة · حجز أونلاين · بدون تعقيد' : 'Ready fields · Online booking · No complexity'}</p>
            <h1>
              {lang === 'ar' ? 'احجز ملعبك' : 'Book Your Field'}
              <span> {lang === 'ar' ? 'في ثوانٍ' : 'in Seconds'}</span>
            </h1>

            <form className="search-card" onSubmit={handleSearch}>
              <div className="field">
                <label htmlFor="hero-city">{lang === 'ar' ? 'المدينة' : 'City'}</label>
                <select id="hero-city" value={city} onChange={(event) => setCity(event.target.value)}>
                  <option value="">{lang === 'ar' ? 'كل المدن' : 'All Cities'}</option>
                  {cities.map((item) => (
                    <option key={item} value={item}>
                      {getCityLabel(item, lang)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="hero-type">{lang === 'ar' ? 'نوع الملعب' : 'Pitch Type'}</label>
                <select
                  id="hero-type"
                  value={pitchType}
                  onChange={(event) => setPitchType(event.target.value)}
                >
                  <option value="">{lang === 'ar' ? 'كل الأنواع' : 'All Types'}</option>
                  {pitchTypes.map((item) => (
                    <option key={item} value={item}>
                      {getPitchTypeLabel(item, lang)}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn--primary search-card__submit">
                {lang === 'ar' ? 'ابحث عن ملعب' : 'Search Field'}
              </button>
            </form>

            <dl className="hero__stats">
              <div>
                <dt>{lang === 'ar' ? 'ملعب متاح' : 'Available Fields'}</dt>
                <dd>{fields.length}</dd>
              </div>
              <div>
                <dt>{lang === 'ar' ? 'متوسط التقييم' : 'Average Rating'}</dt>
                <dd>
                  {(fields.reduce((sum, field) => sum + field.rating, 0) / fields.length).toFixed(1)}
                </dd>
              </div>
              <div>
                <dt>{lang === 'ar' ? 'أرخص ساعة' : 'Lowest Hourly Rate'}</dt>
                <dd>{Math.min(...fields.map((field) => field.pricePerHour))} {lang === 'ar' ? 'ج.م' : 'EGP'}</dd>
              </div>
            </dl>
          </div>

          <div className="hero__panel" aria-hidden="true">
            <div className="hero__scoreboard">
              <span className="hero__scoreboard-label">{lang === 'ar' ? 'مباراة الليلة' : 'Tonight Match'}</span>
              <div className="hero__score">
                <strong>3</strong>
                <span>—</span>
                <strong>2</strong>
              </div>
              <p>{lang === 'ar' ? 'الدقيقة 87 · ملعب التجمع الخامس' : 'Minute 87 · 5th Settlement Field'}</p>
            </div>
            <div className="hero__ball">⚽</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-banner">
          <div>
            <h2>{lang === 'ar' ? 'فريقك مستني الماتش؟' : 'Is your team waiting for the match?'}</h2>
            <p>{lang === 'ar' ? 'اعمل حجزك دلوقتي، واختار من ١٣ ملعبًا وكورت بادل بأسعار تبدأ من ٢٥٠ ج.م للساعة.' : 'Make your booking now and choose from 13 fields and courts starting from 250 EGP/hr.'}</p>
          </div>
          <Link to="/fields" className="btn btn--primary">
            {lang === 'ar' ? 'ابدأ الحجز' : 'Start Booking'}
          </Link>
        </div>
      </section>
    </>
  )
}
