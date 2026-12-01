import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { cities, fields, pitchTypes } from '../data/fields'
import { FieldCard } from '../components/FieldCard'

const steps = [
  {
    title: 'اختار الملعب',
    text: 'اتصفح الملاعب القريبة منك، وشوف النوع والسعر والمرافق قبل الحجز.',
  },
  {
    title: 'حدد الموعد',
    text: 'اختار اليوم وعدد الساعات، والمواعيد المحجوزة بتظهر مقفولة تلقائيًا.',
  },
  {
    title: 'أكد الحجز',
    text: 'سجل اسمك ورقمك، ويظهر الحجز في صفحة «حجوزاتي» بنفس اللحظة.',
  },
]

export function HomePage() {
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
      <section className="hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">ملاعب جاهزة · حجز أونلاين · بدون تعقيد</p>
            <h1>
              احجز ملعبك
              <span> في ثوانٍ</span>
            </h1>
            <p className="hero__lead">
              ملاعب كرة قدم خماسية وسباعية وكورتات بادل في القاهرة والجيزة والإسكندرية والمنصورة.
              اختار الوقت المناسب لفريقك، وسيب الباقي علينا.
            </p>

            <form className="search-card" onSubmit={handleSearch}>
              <div className="field">
                <label htmlFor="hero-city">المدينة</label>
                <select id="hero-city" value={city} onChange={(event) => setCity(event.target.value)}>
                  <option value="">كل المدن</option>
                  {cities.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="hero-type">نوع الملعب</label>
                <select
                  id="hero-type"
                  value={pitchType}
                  onChange={(event) => setPitchType(event.target.value)}
                >
                  <option value="">كل الأنواع</option>
                  {pitchTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn--primary search-card__submit">
                ابحث عن ملعب
              </button>
            </form>

            <dl className="hero__stats">
              <div>
                <dt>ملعب متاح</dt>
                <dd>{fields.length}</dd>
              </div>
              <div>
                <dt>متوسط التقييم</dt>
                <dd>
                  {(fields.reduce((sum, field) => sum + field.rating, 0) / fields.length).toFixed(1)}
                </dd>
              </div>
              <div>
                <dt>أرخص ساعة</dt>
                <dd>{Math.min(...fields.map((field) => field.pricePerHour))} ج.م</dd>
              </div>
            </dl>
          </div>

          <div className="hero__panel" aria-hidden="true">
            <div className="hero__scoreboard">
              <span className="hero__scoreboard-label">مباراة الليلة</span>
              <div className="hero__score">
                <strong>3</strong>
                <span>—</span>
                <strong>2</strong>
              </div>
              <p>الدقيقة 87 · ملعب التجمع الخامس</p>
            </div>
            <div className="hero__ball">⚽</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">اختر نوع الملعب</p>
              <h2>تصفح حسب النوع</h2>
            </div>
          </div>

          <div className="category-grid">
            <Link to="/football" className="category-card category-card--football">
              <span className="category-card__icon">⚽</span>
              <div className="category-card__info">
                <h3>ملاعب كورة</h3>
                <p>10 ملعب</p>
              </div>
            </Link>
            <Link to="/padel" className="category-card category-card--padel">
              <span className="category-card__icon">🎾</span>
              <div className="category-card__info">
                <h3>كورتات بادل</h3>
                <p>3 كورت</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">الأكثر طلبًا</p>
              <h2>ملاعب مختارة لك</h2>
            </div>
            <Link to="/fields" className="link-arrow">
              شوف كل الملاعب
              <span aria-hidden="true">←</span>
            </Link>
          </div>

          <div className="fields-grid">
            {featured.map((field) => (
              <FieldCard key={field.id} field={field} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">خطوات بسيطة</p>
              <h2>إزاي تحجز في ٣ خطوات</h2>
            </div>
          </div>

          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.title} className="step">
                <span className="step__number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container cta-banner">
          <div>
            <h2>فريقك مستني الماتش؟</h2>
            <p>اعمل حجزك دلوقتي، واختار من ١٣ ملعبًا وكورت بادل بأسعار تبدأ من ٢٥٠ ج.م للساعة.</p>
          </div>
          <Link to="/fields" className="btn btn--primary">
            ابدأ الحجز
          </Link>
        </div>
      </section>
    </>
  )
}
