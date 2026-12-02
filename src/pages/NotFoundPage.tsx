import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export function NotFoundPage() {
  const { lang } = useLanguage()

  return (
    <div className="section">
      <div className="container">
        <div className="empty" style={{ minHeight: '50vh' }}>
          <p className="empty__icon" style={{ fontSize: '4rem' }}>🥅</p>
          <h1>404</h1>
          <h2>{lang === 'ar' ? 'الصفحة دي مش موجودة!' : 'Page not found!'}</h2>
          <p>
            {lang === 'ar'
              ? 'يبدو إن الكرة خرجت بره الملعب. رجّعها للمرمى الصحيح.'
              : 'Looks like the ball went out of bounds. Let’s get it back on the pitch.'}
          </p>
          <Link to="/" className="btn btn--primary">{lang === 'ar' ? 'الصفحة الرئيسية' : 'Back to Home'}</Link>
        </div>
      </div>
    </div>
  )
}
