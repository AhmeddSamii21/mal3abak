import { Link, useParams, useNavigate } from 'react-router-dom'
import type { PitchType } from '../types'
import { fields } from '../data/fields'
import { FieldCard } from '../components/FieldCard'
import { useLanguage } from '../context/LanguageContext'

const typeMap: Record<string, { labelAr: string; labelEn: string; type: PitchType }> = {
  '5': { labelAr: 'خماسي', labelEn: 'Five-a-side', type: 'خماسي' },
  '7': { labelAr: 'سباعي', labelEn: 'Seven-a-side', type: 'سباعي' },
  '3': { labelAr: 'ثلاثي', labelEn: 'Three-a-side', type: 'ثلاثي' },
  '11': { labelAr: 'حادي عشر', labelEn: 'Eleven-a-side', type: 'حادي عشر' },
}

export function FootballListingPage() {
  const { lang } = useLanguage()
  const { type } = useParams()
  const navigate = useNavigate()
  const config = type ? typeMap[type] : null

  if (!config) {
    return <div>{lang === 'ar' ? 'نوع غير معروف' : 'Unknown type'}</div>
  }

  const results = fields.filter(f => f.pitchType === config.type)
  const label = lang === 'ar' ? config.labelAr : config.labelEn

  return (
    <div className="section">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">{lang === 'ar' ? 'الرئيسية' : 'Home'}</Link>
          <span>/</span>
          <Link to="/football">{lang === 'ar' ? 'كورة' : 'Football'}</Link>
          <span>/</span>
          <span className="current">{label}</span>
        </nav>

        <header className="page-head">
          <button onClick={() => navigate(-1)} className="back-link" style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', padding: 0, marginBottom: '0.5rem', fontWeight: 600 }}>
             &larr; {lang === 'ar' ? 'رجوع' : 'Back'}
          </button>
          <h1>{lang === 'ar' ? `ملاعب ${label}` : `${label} Fields`}</h1>
          <p className="page-head__lead">{results.length} {lang === 'ar' ? 'ملعب متاح' : 'fields available'}</p>
        </header>

        {results.length > 0 ? (
          <div className="fields-grid">
            {results.map((field) => (
              <FieldCard key={field.id} field={field} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p className="empty__icon">🏟️</p>
            <h2>{lang === 'ar' ? `مفيش ملاعب ${label} حالياً` : `No ${label} fields available`}</h2>
            <p>{lang === 'ar' ? 'بنضيف ملاعب جديدة باستمرار، ارجع شيك كمان شوية!' : 'We add new fields continuously, check back soon!'}</p>
            <Link to="/football" className="btn btn--primary">{lang === 'ar' ? 'رجوع للأنواع' : 'Back to types'}</Link>
          </div>
        )}
      </div>
    </div>
  )
}
