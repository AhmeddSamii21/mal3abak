import { Link, useNavigate } from 'react-router-dom'
import type { PitchType } from '../types'
import { fields } from '../data/fields'

export function FootballLandingPage() {
  const navigate = useNavigate()
  
  const getStats = (type: PitchType) => {
    const filtered = fields.filter(f => f.pitchType === type)
    const minPrice = filtered.length > 0 ? Math.min(...filtered.map(f => f.pricePerHour)) : 0
    return { count: filtered.length, minPrice }
  }

  const types: { type: PitchType; label: string; icon: string; path: string }[] = [
    { type: 'خماسي', label: 'خماسي', icon: '⚽', path: '5' },
    { type: 'سباعي', label: 'سباعي', icon: '🏟️', path: '7' },
    { type: 'ثلاثي', label: 'ثلاثي', icon: '🏃', path: '3' },
    { type: 'حادي عشر', label: 'حادي عشر', icon: '🏆', path: '11' },
  ]

  return (
    <div className="section">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">الرئيسية</Link>
          <span>/</span>
          <span className="current">ملاعب كورة</span>
        </nav>

        <header className="page-head">
          <button onClick={() => navigate(-1)} className="back-link">
             &rarr; رجوع
          </button>
          <h1>ملاعب كرة القدم</h1>
          <p className="page-head__lead">اختار نوع الملعب المفضل لفريقك</p>
        </header>

        <div className="category-grid">
          {types.map(t => {
            const stats = getStats(t.type)
            return (
              <Link key={t.type} to={`/football/${t.path}`} className="subcat-card">
                <span className="subcat-card__icon">{t.icon}</span>
                <div className="subcat-card__info">
                  <h3>{t.label}</h3>
                  <p>{stats.count} ملعب</p>
                  {stats.count > 0 && <span className="subcat-card__price">يبدأ من {stats.minPrice} ج.م</span>}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
