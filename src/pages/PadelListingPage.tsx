import { Link } from 'react-router-dom'
import { fields } from '../data/fields'
import { FieldCard } from '../components/FieldCard'
import { useLanguage } from '../context/LanguageContext'

export function PadelListingPage() {
  const { lang } = useLanguage()
  const results = fields.filter(f => f.sportType === 'بادل')

  return (
    <div className="section">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">{lang === 'ar' ? 'الرئيسية' : 'Home'}</Link>
          <span>/</span>
          <span className="current">{lang === 'ar' ? 'بادل' : 'Padel'}</span>
        </nav>

        <header className="page-head">
          <h1>{lang === 'ar' ? 'كورتات البادل' : 'Padel Courts'}</h1>
          <p className="page-head__lead">{results.length} {lang === 'ar' ? 'كورت متاح' : 'courts available'}</p>
        </header>

        {results.length > 0 ? (
          <div className="fields-grid">
            {results.map((field) => (
              <FieldCard key={field.id} field={field} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p className="empty__icon">🎾</p>
            <h2>{lang === 'ar' ? 'مفيش كورتات بادل حالياً' : 'No padel courts available'}</h2>
            <p>{lang === 'ar' ? 'بنضيف كورتات جديدة باستمرار، ارجع شيك كمان شوية!' : 'We add new courts continuously, check back soon!'}</p>
            <Link to="/" className="btn btn--primary">{lang === 'ar' ? 'الصفحة الرئيسية' : 'Home'}</Link>
          </div>
        )}
      </div>
    </div>
  )
}
