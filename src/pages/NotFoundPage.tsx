import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="section">
      <div className="container empty">
        <p className="empty__icon" aria-hidden="true">🟥</p>
        <h1>الكورة خرجت بره الملعب</h1>
        <p>الصفحة اللي بتدور عليها مش موجودة. خلينا نرجّعك للملعب.</p>
        <Link to="/" className="btn btn--primary">
          رجوع للرئيسية
        </Link>
      </div>
    </div>
  )
}
