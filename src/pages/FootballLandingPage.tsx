import { Link, useNavigate } from 'react-router-dom'
import type { PitchType } from '../types'
import { fields } from '../data/fields'
import { useLanguage } from '../context/LanguageContext'

export function FootballLandingPage() {
  const { lang } = useLanguage()
  const navigate = useNavigate()

  const getStats = (type: PitchType) => {
    const filtered = fields.filter(f => f.pitchType === type)
    const minPrice = filtered.length > 0 ? Math.min(...filtered.map(f => f.pricePerHour)) : 0
    return { count: filtered.length, minPrice }
  }

  const types: { type: PitchType; labelAr: string; labelEn: string; icon: string; path: string }[] = [
    { type: 'خماسي', labelAr: 'خماسي', labelEn: 'Five-a-side', icon: '⚽', path: '5' },
    { type: 'سباعي', labelAr: 'سباعي', labelEn: 'Seven-a-side', icon: '🏟️', path: '7' },
    { type: 'ثلاثي', labelAr: 'ثلاثي', labelEn: 'Three-a-side', icon: '🏃', path: '3' },
    { type: 'حادي عشر', labelAr: 'حادي عشر', labelEn: 'Eleven-a-side', icon: '🏆', path: '11' },
  ]

  return (
    <div className="section">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">{lang === 'ar' ? 'الرئيسية' : 'Home'}</Link>
          <span>/</span>
          <span className="current">{lang === 'ar' ? 'ملاعب كورة' : 'Football Fields'}</span>
        </nav>

        <header className="page-head">
          <button onClick={() => navigate(-1)} className="back-link" style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', padding: 0, marginBottom: '0.5rem', fontWeight: 600 }}>
             &larr; {lang === 'ar' ? 'رجوع' : 'Back'}
          </button>
          <h1>{lang === 'ar' ? 'ملاعب كرة القدم' : 'Football Fields'}</h1>
          <p className="page-head__lead">{lang === 'ar' ? 'اختار نوع الملعب المفضل لفريقك' : 'Choose your team favorite pitch type'}</p>
        </header>

        <div className="fields-grid">
          {types.map(t => {
            const stats = getStats(t.type)
            return (
              <Link key={t.type} to={`/football/${t.path}`} className="subcat-card">
                <span className="subcat-card__icon">{t.icon}</span>
                <div className="subcat-card__info">
                  <h3>{lang === 'ar' ? t.labelAr : t.labelEn}</h3>
                  <p>{stats.count} {lang === 'ar' ? 'ملعب' : 'fields'}</p>
                  {stats.count > 0 && <span className="subcat-card__price">{lang === 'ar' ? `يبدأ من ${stats.minPrice} ج.م` : `From ${stats.minPrice} EGP`}</span>}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
