import { Link, useNavigate } from 'react-router-dom'
import { fields } from '../data/fields'
import { FieldCard } from '../components/FieldCard'

export function PadelListingPage() {
  const navigate = useNavigate()
  const results = fields.filter(f => f.pitchType === 'بادل')

  return (
    <div className="section">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">الرئيسية</Link>
          <span>/</span>
          <span className="current">بادل</span>
        </nav>

        <header className="page-head">
          <button onClick={() => navigate(-1)} className="back-link">
             &rarr; رجوع
          </button>
          <h1>كورتات البادل</h1>
          <p className="page-head__lead">{results.length} كورت متاح</p>
        </header>

        <div className="fields-grid">
          {results.map((field) => (
            <FieldCard key={field.id} field={field} />
          ))}
        </div>
      </div>
    </div>
  )
}
