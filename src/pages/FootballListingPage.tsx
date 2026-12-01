import { Link, useParams, useNavigate } from 'react-router-dom'
import type { PitchType } from '../types'
import { fields } from '../data/fields'
import { FieldCard } from '../components/FieldCard'

const typeMap: Record<string, { label: string; type: PitchType }> = {
  '5': { label: 'خماسي', type: 'خماسي' },
  '7': { label: 'سباعي', type: 'سباعي' },
  '3': { label: 'ثلاثي', type: 'ثلاثي' },
  '11': { label: 'حادي عشر', type: 'حادي عشر' },
}

export function FootballListingPage() {
  const { type } = useParams()
  const navigate = useNavigate()
  const config = type ? typeMap[type] : null

  if (!config) {
    return <div>نوع غير معروف</div>
  }

  const results = fields.filter(f => f.pitchType === config.type)

  return (
    <div className="section">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">الرئيسية</Link>
          <span>/</span>
          <Link to="/football">كورة</Link>
          <span>/</span>
          <span className="current">{config.label}</span>
        </nav>

        <header className="page-head">
          <button onClick={() => navigate(-1)} className="back-link">
             &rarr; رجوع
          </button>
          <h1>ملاعب {config.label}</h1>
          <p className="page-head__lead">{results.length} ملعب متاح</p>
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
            <h2>مفيش ملاعب {config.label} حالياً</h2>
            <p>بنضيف ملاعب جديدة باستمرار، ارجع شيك كمان شوية!</p>
            <Link to="/football" className="btn btn--primary">رجوع للأنواع</Link>
          </div>
        )}
      </div>
    </div>
  )
}
